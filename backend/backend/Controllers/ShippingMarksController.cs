using System.Reflection;
using backend.Data;
using backend.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using OfficeOpenXml;
using OfficeOpenXml.Style;

[Route("api/[controller]")]
[ApiController]
public class ShippingMarksController : ControllerBase
{
    private static readonly PropertyInfo[] ColProperties = Enumerable
        .Range(0, 61)
        .Select(i => typeof(ShippingMark).GetProperty($"Col{i}")!)
        .ToArray();

    private readonly ApplicationDbContext _context;

    public ShippingMarksController(ApplicationDbContext context)
    {
        _context = context;
    }

    // GET: api/ShippingMarks
    [HttpGet]
    public async Task<ActionResult<PagedShippingMarksResponse>> GetShippingMarks(
        [FromQuery] string? searchString = null,
        [FromQuery] int page = 1,
        [FromQuery] int pageSize = 5,
        [FromQuery] string sortDirection = "asc",
        [FromQuery] string sortField = "Style PPJ")
    {
        page = Math.Max(1, page);
        pageSize = Math.Clamp(pageSize, 1, 500);
        var isDescending = string.Equals(sortDirection, "desc", StringComparison.OrdinalIgnoreCase);

        IQueryable<ShippingMark> cartons = _context.ShippingMark.AsNoTracking();

        if (!string.IsNullOrWhiteSpace(searchString))
        {
            var term = searchString.Trim().ToUpper();
            cartons = cartons.Where(p =>
                p.StylePPJ.ToUpper().Contains(term) ||
                p.Brand.ToUpper().Contains(term));
        }

        if (string.Equals(sortField, "Brand", StringComparison.OrdinalIgnoreCase))
        {
            cartons = isDescending
                ? cartons.OrderByDescending(p => p.Brand).ThenByDescending(p => p.StylePPJ)
                : cartons.OrderBy(p => p.Brand).ThenBy(p => p.StylePPJ);
            sortField = "Brand";
        }
        else
        {
            cartons = isDescending
                ? cartons.OrderByDescending(p => p.StylePPJ).ThenByDescending(p => p.Brand)
                : cartons.OrderBy(p => p.StylePPJ).ThenBy(p => p.Brand);
            sortField = "Style PPJ";
        }

        var totalCount = await cartons.CountAsync();
        var totalPages = (int)Math.Ceiling(totalCount / (double)pageSize);
        var items = await cartons
            .Skip((page - 1) * pageSize)
            .Take(pageSize)
            .ToListAsync();

        return Ok(new PagedShippingMarksResponse(
            items,
            page,
            totalPages,
            totalCount,
            pageSize,
            page > 1,
            page < totalPages,
            sortField,
            isDescending ? "desc" : "asc"));
    }

    // GET: api/ShippingMarks/5
    [HttpGet("{id}")]
    public async Task<ActionResult<ShippingMark>> GetShippingMark(int id)
    {
        var shippingmark = await _context.ShippingMark.FindAsync(id);

        if (shippingmark == null)
        {
            return NotFound();
        }

        return shippingmark;
    }

    // GET: api/ShippingMarks/5/details
    [HttpGet("{id}/details")]
    public async Task<ActionResult<ShippingMarkDetailsResponse>> GetShippingMarkDetails(int id)
    {
        var cartonLabel = await _context.ShippingMark
            .AsNoTracking()
            .FirstOrDefaultAsync(m => m.ID == id);

        if (cartonLabel == null)
        {
            return NotFound();
        }

        var (names, values) = ExtractNonZeroSizes(cartonLabel, useDownloadLabelsFormat: false);

        return Ok(new ShippingMarkDetailsResponse(cartonLabel, names, values));
    }

    // PUT: api/ShippingMarks/5
    // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
    [HttpPut("{id}")]
    public async Task<IActionResult> PutShippingMark(int id, ShippingMark shippingmark)
    {
        if (id != shippingmark.ID)
        {
            return BadRequest();
        }

        _context.Entry(shippingmark).State = EntityState.Modified;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!ShippingMarkExists(id))
            {
                return NotFound();
            }
            else
            {
                throw;
            }
        }

        return NoContent();
    }

    // POST: api/ShippingMarks
    // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
    [HttpPost]
    public async Task<ActionResult<ShippingMark>> PostShippingMark(ShippingMark shippingmark)
    {
        _context.ShippingMark.Add(shippingmark);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetShippingMark), new { id = shippingmark.ID }, shippingmark);
    }

    // DELETE: api/ShippingMarks/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteShippingMark(int id)
    {
        var shippingmark = await _context.ShippingMark.FindAsync(id);
        if (shippingmark == null)
        {
            return NotFound();
        }

        _context.ShippingMark.Remove(shippingmark);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    // POST: api/ShippingMarks/InsertFromExcel
    [HttpPost("InsertFromExcel")]
    public async Task<IActionResult> InsertFromExcel(IFormFile? theExcel)
    {
        if (theExcel == null || theExcel.Length == 0)
        {
            return BadRequest(new
            {
                message = "Please select an Excel file to upload. File type must be .csv or .xlsx!"
            });
        }

        ExcelPackage.LicenseContext = LicenseContext.NonCommercial;

        try
        {
            using var memoryStream = new MemoryStream();
            await theExcel.CopyToAsync(memoryStream);
            memoryStream.Position = 0;

            using var excel = new ExcelPackage(memoryStream);
            var workSheet = excel.Workbook.Worksheets.FirstOrDefault();
            if (workSheet?.Dimension == null)
            {
                return BadRequest(new { message = "The uploaded Excel workbook contains no data." });
            }

            var start = workSheet.Dimension.Start;
            var end = workSheet.Dimension.End;
            var cartonLabels = new List<ShippingMark>();

            for (int row = start.Row + 2; row <= end.Row; row++)
            {
                var l = new ShippingMark
                {
                    CartonNumber = ConvertInput(workSheet.Cells[row, 1].Text),
                    BuyerCartonNumber = ConvertInput(workSheet.Cells[row, 4].Text),
                    StylePPJ = workSheet.Cells[row, 6].Text,
                    Brand = workSheet.Cells[row, 7].Text,
                    Description = workSheet.Cells[row, 8].Text,
                    Fab = workSheet.Cells[row, 9].Text,
                    ColorName = workSheet.Cells[row, 10].Text,
                    Col000 = ConvertInput(workSheet.Cells[row, 11].Text),
                    Col00 = ConvertInput(workSheet.Cells[row, 12].Text)
                };

                for (int p = 0; p < ColProperties.Length; p++)
                {
                    ColProperties[p].SetValue(l, ConvertInput(workSheet.Cells[row, p + 13].Text));
                }

                l.Size2XS = ConvertInput(workSheet.Cells[row, 74].Text);
                l.SizeXS = ConvertInput(workSheet.Cells[row, 75].Text);
                l.SizeS = ConvertInput(workSheet.Cells[row, 76].Text);
                l.SizeM = ConvertInput(workSheet.Cells[row, 77].Text);
                l.SizeL = ConvertInput(workSheet.Cells[row, 78].Text);
                l.SizeXL = ConvertInput(workSheet.Cells[row, 79].Text);
                l.Size2XL = ConvertInput(workSheet.Cells[row, 80].Text);
                l.Size3XL = ConvertInput(workSheet.Cells[row, 81].Text);

                l.SizeX = ConvertInput(workSheet.Cells[row, 82].Text);
                l.SizeX1 = ConvertInput(workSheet.Cells[row, 83].Text);
                l.SizeX2 = ConvertInput(workSheet.Cells[row, 84].Text);
                l.SizeX3 = ConvertInput(workSheet.Cells[row, 85].Text);
                l.SizeLL = ConvertInput(workSheet.Cells[row, 86].Text);
                l.Size3L = ConvertInput(workSheet.Cells[row, 87].Text);
                l.Size4L = ConvertInput(workSheet.Cells[row, 88].Text);
                l.Size5L = ConvertInput(workSheet.Cells[row, 89].Text);

                l.TotalQuantity = ConvertInput(workSheet.Cells[row, 90].Text);
                l.CartonQuantity = ConvertInput(workSheet.Cells[row, 91].Text);
                l.TotalPieces = ConvertInput(workSheet.Cells[row, 92].Text);
                l.TotalNetWeight = ConvertDouble(workSheet.Cells[row, 93].Text);
                l.TotalGrossWeight = ConvertDouble(workSheet.Cells[row, 94].Text);
                l.Dimension = workSheet.Cells[row, 95].Text;

                if (l.TotalQuantity != 0 &&
                    l.CartonQuantity != 0 &&
                    l.TotalPieces != 0 &&
                    l.TotalNetWeight != 0 &&
                    l.TotalGrossWeight != 0)
                {
                    cartonLabels.Add(l);
                }
            }

            await _context.ShippingMark.AddRangeAsync(cartonLabels);
            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Data successfully uploaded!",
                insertedCount = cartonLabels.Count
            });
        }
        catch (Exception ex)
        {
            var uploadMessage =
                "Incorrect column placement or missing columns. " +
                "Please review the upload format by download the upload guideline on the right. " +
                "(Sai vị trí cột hoặc thiếu cột. Vui lòng xem xét hướng dẫn tải lên) " +
                ex.GetBaseException().Message;

            return BadRequest(new { message = uploadMessage });
        }
    }

    // GET/POST: api/ShippingMarks/DownloadLabels
    [HttpGet("DownloadLabels")]
    [HttpPost("DownloadLabels")]
    public async Task<IActionResult> DownloadLabels()
    {
        var labels = await _context.ShippingMark
            .AsNoTracking()
            .OrderBy(l => l.BuyerCartonNumber)
            .ToListAsync();

        if (labels.Count == 0)
        {
            return NotFound(new { message = "Failed to download. Currently there is no record on the page." });
        }

        ExcelPackage.LicenseContext = LicenseContext.NonCommercial;

        try
        {
            using var package = new ExcelPackage();
            var workSheet = package.Workbook.Worksheets.Add("Sheet1");
            int startRow = 2;
            int maxValue = labels.Max(l => l.BuyerCartonNumber);

            foreach (var l in labels)
            {
                workSheet.Cells[startRow, 1].Value = "DESCRIPTION";
                workSheet.Cells[startRow + 1, 1].Value = "STYLE #";
                workSheet.Cells[startRow + 3, 1].Value = "COLORS";
                workSheet.Cells[startRow + 4, 1].Value = "SIZE";
                workSheet.Cells[startRow + 5, 1].Value = "QTY";
                workSheet.Cells[startRow + 7, 1].Value = "TOTAL QTY";
                workSheet.Cells[startRow + 9, 1].Value = "NET. WT";
                workSheet.Cells[startRow + 11, 1].Value = "GROSS WT";
                workSheet.Cells[startRow + 13, 1].Value = "DIMS";
                workSheet.Cells[startRow + 15, 1].Value = "CARTON #";
                workSheet.Cells[startRow + 17, 1].Value = "MADE IN VIETNAM";
                workSheet.Cells[startRow + 17, 1].Style.HorizontalAlignment = ExcelHorizontalAlignment.Center;
                workSheet.Cells[startRow + 17, 1, startRow + 17, 15].Merge = true;

                workSheet.Cells[startRow, 3].Value = ":";
                workSheet.Cells[startRow + 1, 3].Value = ":";
                workSheet.Cells[startRow + 3, 3].Value = ":";
                workSheet.Cells[startRow + 4, 3].Value = ":";
                workSheet.Cells[startRow + 7, 3].Value = ":";
                workSheet.Cells[startRow + 9, 3].Value = ":";
                workSheet.Cells[startRow + 11, 3].Value = ":";
                workSheet.Cells[startRow + 13, 3].Value = ":";
                workSheet.Cells[startRow + 15, 3].Value = ":";

                workSheet.Cells[startRow, 4].Value = l.Brand.ToUpper();
                workSheet.Cells[startRow + 1, 4].Value = l.StylePPJ.ToUpper();
                workSheet.Cells[startRow + 3, 4].Value = l.ColorName.ToUpper();

                var (names, values) = ExtractNonZeroSizes(l, useDownloadLabelsFormat: true);

                for (int i = 0; i < values.Count; i++)
                {
                    workSheet.Cells[startRow + 4, i + 4].Value = names[i];
                    workSheet.Cells[startRow + 4, i + 4].Style.Font.UnderLine = true;
                    workSheet.Cells[startRow + 5, i + 4].Value = values[i];
                    workSheet.Cells[startRow + 4, i + 4].Style.HorizontalAlignment = ExcelHorizontalAlignment.Center;
                    workSheet.Cells[startRow + 5, i + 4].Style.HorizontalAlignment = ExcelHorizontalAlignment.Center;
                }

                workSheet.Cells[startRow + 7, 8].Value = l.TotalQuantity.ToString().ToUpper() + " PCS";
                workSheet.Cells[startRow + 9, 8].Value = l.TotalNetWeight.ToString().ToUpper() + " KGS";
                workSheet.Cells[startRow + 11, 8].Value = l.TotalGrossWeight.ToString().ToUpper() + " KGS";

                char[] dmsn = l.Dimension.ToUpper().ToCharArray();
                workSheet.Cells[startRow + 13, 6].Value = dmsn.Length >= 8
                    ? $"{dmsn[0]}{dmsn[1]}CM {dmsn[2]} {dmsn[3]}{dmsn[4]}CM {dmsn[5]} {dmsn[6]}{dmsn[7]}CM"
                    : l.Dimension.ToUpper();

                workSheet.Cells[startRow + 15, 6].Value = l.BuyerCartonNumber.ToString().ToUpper();
                workSheet.Cells[startRow + 15, 6].Style.HorizontalAlignment = ExcelHorizontalAlignment.Center;
                workSheet.Cells[startRow + 15, 6, startRow + 15, 8].Merge = true;
                workSheet.Cells[startRow + 15, 9].Value = "OF";
                workSheet.Cells[startRow + 15, 11].Value = maxValue.ToString();

                for (int i = 0; i <= 17; i++)
                {
                    workSheet.Cells[startRow + i, 1].Style.Border.Left.Style = ExcelBorderStyle.Medium;
                    workSheet.Cells[startRow + i, 15].Style.Border.Right.Style = ExcelBorderStyle.Medium;
                }

                for (int i = 1; i <= 15; i++)
                {
                    workSheet.Cells[startRow - 1, i].Style.Border.Bottom.Style = ExcelBorderStyle.Medium;
                    workSheet.Cells[startRow + 17, i].Style.Border.Bottom.Style = ExcelBorderStyle.Medium;
                }

                startRow += 20;
            }

            workSheet.Cells.Style.Font.Name = "Times New Roman";
            workSheet.Cells.Style.Font.Size = 36;
            workSheet.Cells.Style.Font.Bold = true;

            workSheet.Column(1).Width = 18.67;
            workSheet.Column(2).Width = 46.67;
            workSheet.Column(3).Width = 11.67;

            for (int i = 4; i <= 15; i++)
            {
                workSheet.Column(i).Width = 10.67;
            }

            workSheet.Row(1).Height = 60;
            workSheet.Row(2).Height = 72.60;
            workSheet.Row(3).Height = 56.40;
            workSheet.Row(4).Height = 21.00;
            workSheet.Row(5).Height = 46.80;
            workSheet.Row(6).Height = 48.00;
            workSheet.Row(7).Height = 66.00;

            for (int i = 8; i <= 15; i++)
            {
                workSheet.Row(i).Height = 46.80;
            }

            workSheet.Row(16).Height = 34.20;
            workSheet.Row(17).Height = 46.80;
            workSheet.Row(18).Height = 33.00;
            workSheet.Row(19).Height = 47.40;

            workSheet.PrinterSettings.HeaderMargin = 0;
            workSheet.PrinterSettings.FooterMargin = 0;
            workSheet.PrinterSettings.TopMargin = 0.2m;
            workSheet.PrinterSettings.LeftMargin = 0.3m;
            workSheet.PrinterSettings.RightMargin = 0.25m;
            workSheet.PrinterSettings.BottomMargin = 0.22m;
            workSheet.PrinterSettings.HorizontalCentered = true;
            workSheet.PrinterSettings.PaperSize = ePaperSize.A4;
            workSheet.PrinterSettings.Scale = 46;

            var fileBytes = package.GetAsByteArray();
            return File(
                fileBytes,
                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
                "listToPrint.xlsx");
        }
        catch (Exception ex)
        {
            return StatusCode(StatusCodes.Status500InternalServerError, new
            {
                message = ex.GetBaseException().Message
            });
        }
    }

    // DELETE: api/ShippingMarks/DeleteAll
    [HttpDelete("DeleteAll")]
    public async Task<IActionResult> DeleteAll()
    {
        var count = await _context.ShippingMark.CountAsync();
        if (count == 0)
        {
            return NotFound(new { message = "Failed to delete. Currently there is no record on the page." });
        }

        try
        {
            var deletedCount = await _context.ShippingMark.ExecuteDeleteAsync();
            return Ok(new
            {
                message = $"{deletedCount} records deleted!",
                deletedCount
            });
        }
        catch (Exception ex)
        {
            return StatusCode(StatusCodes.Status500InternalServerError, new
            {
                message = ex.GetBaseException().Message
            });
        }
    }

    private static (List<string> Names, List<int> Values) ExtractNonZeroSizes(
        ShippingMark mark,
        bool useDownloadLabelsFormat)
    {
        var names = new List<string>();
        var values = new List<int>();

        void AddIfNonZero(string name, int value)
        {
            if (value != 0)
            {
                names.Add(name);
                values.Add(value);
            }
        }

        AddIfNonZero("000", mark.Col000);
        AddIfNonZero("00", mark.Col00);

        for (int i = 0; i < ColProperties.Length; i++)
        {
            int val = (int)ColProperties[i].GetValue(mark)!;
            AddIfNonZero($"{i}", val);
        }

        AddIfNonZero(useDownloadLabelsFormat ? "2XS" : "XXS", mark.Size2XS);
        AddIfNonZero("XS", mark.SizeXS);
        AddIfNonZero("S", mark.SizeS);
        AddIfNonZero("M", mark.SizeM);
        AddIfNonZero("L", mark.SizeL);
        AddIfNonZero("XL", mark.SizeXL);
        AddIfNonZero(useDownloadLabelsFormat ? "2XL" : "XXL", mark.Size2XL);
        AddIfNonZero("3XL", mark.Size3XL);

        AddIfNonZero("X", mark.SizeX);
        AddIfNonZero("X1", mark.SizeX1);
        AddIfNonZero("X2", mark.SizeX2);
        AddIfNonZero("X3", mark.SizeX3);
        AddIfNonZero("LL", mark.SizeLL);
        AddIfNonZero("3L", mark.Size3L);
        AddIfNonZero("4L", mark.Size4L);
        AddIfNonZero("5L", mark.Size5L);

        return (names, values);
    }

    private static int ConvertInput(string? input)
    {
        return string.IsNullOrWhiteSpace(input) ? 0 : int.Parse(input.Trim());
    }

    private static double ConvertDouble(string? input)
    {
        return string.IsNullOrWhiteSpace(input) ? 0 : double.Parse(input.Trim());
    }

    private bool ShippingMarkExists(int id)
    {
        return _context.ShippingMark.Any(e => e.ID == id);
    }
}

public record PagedShippingMarksResponse(
    IReadOnlyList<ShippingMark> Items,
    int PageIndex,
    int TotalPages,
    int TotalCount,
    int PageSize,
    bool HasPreviousPage,
    bool HasNextPage,
    string SortField,
    string SortDirection);

public record ShippingMarkDetailsResponse(
    ShippingMark ShippingMark,
    IReadOnlyList<string> Names,
    IReadOnlyList<int> Values);
