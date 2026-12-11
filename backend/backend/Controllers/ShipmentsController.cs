using backend.Data;
using backend.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

[Route("api/[controller]")]
[ApiController]
public class ShipmentsController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public ShipmentsController(ApplicationDbContext context)
    {
        _context = context;
    }

    // GET: api/Shipments
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Shipment>>> GetShipment()
    {
        return await _context.Shipment
            .AsNoTracking()
            .Include(s => s.Order)
            .ToListAsync();
    }

    // GET: api/Shipments/5
    [HttpGet("{id}")]
    public async Task<ActionResult<Shipment>> GetShipment(int id)
    {
        var shipment = await _context.Shipment
            .AsNoTracking()
            .Include(s => s.Order)
            .FirstOrDefaultAsync(m => m.Id == id);

        if (shipment == null)
        {
            return NotFound();
        }

        return shipment;
    }

    // PUT: api/Shipments/5
    // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
    [HttpPut("{id}")]
    public async Task<IActionResult> PutShipment(int id, Shipment shipment)
    {
        if (id != shipment.Id)
        {
            return BadRequest();
        }

        if (!await _context.Order.AnyAsync(o => o.Id == shipment.OrderId))
        {
            return BadRequest(new { message = $"Order with ID {shipment.OrderId} does not exist." });
        }

        _context.Entry(shipment).State = EntityState.Modified;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!ShipmentExists(id))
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

    // POST: api/Shipments
    // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
    [HttpPost]
    public async Task<ActionResult<Shipment>> PostShipment(Shipment shipment)
    {
        if (!await _context.Order.AnyAsync(o => o.Id == shipment.OrderId))
        {
            return BadRequest(new { message = $"Order with ID {shipment.OrderId} does not exist." });
        }

        _context.Shipment.Add(shipment);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetShipment), new { id = shipment.Id }, shipment);
    }

    // DELETE: api/Shipments/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteShipment(int id)
    {
        var shipment = await _context.Shipment.FindAsync(id);
        if (shipment == null)
        {
            return NotFound();
        }

        _context.Shipment.Remove(shipment);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    private bool ShipmentExists(int id)
    {
        return _context.Shipment.Any(e => e.Id == id);
    }
}
