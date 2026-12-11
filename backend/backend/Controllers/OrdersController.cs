using backend.Data;
using backend.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

[Route("api/[controller]")]
[ApiController]
public class OrdersController : ControllerBase
{
    private readonly ApplicationDbContext _context;

    public OrdersController(ApplicationDbContext context)
    {
        _context = context;
    }

    // GET: api/Orders
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Order>>> GetOrder([FromQuery] string? searchString = null)
    {
        IQueryable<Order> orders = _context.Order
            .AsNoTracking()
            .Include(o => o.Client);

        if (!string.IsNullOrWhiteSpace(searchString))
        {
            var term = searchString.Trim().ToUpper();
            orders = orders.Where(o =>
                (o.Client != null && o.Client.Name.ToUpper().Contains(term)) ||
                o.Status.ToUpper().Contains(term));
        }

        return await orders.ToListAsync();
    }

    // GET: api/Orders/5
    [HttpGet("{id}")]
    public async Task<ActionResult<Order>> GetOrder(int id)
    {
        var order = await _context.Order
            .AsNoTracking()
            .Include(o => o.Client)
            .FirstOrDefaultAsync(m => m.Id == id);

        if (order == null)
        {
            return NotFound();
        }

        return order;
    }

    // PUT: api/Orders/5
    // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
    [HttpPut("{id}")]
    public async Task<IActionResult> PutOrder(int id, Order order)
    {
        if (id != order.Id)
        {
            return BadRequest();
        }

        if (!await _context.Client.AnyAsync(c => c.Id == order.ClientId))
        {
            return BadRequest(new { message = $"Client with ID {order.ClientId} does not exist." });
        }

        _context.Entry(order).State = EntityState.Modified;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!OrderExists(id))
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

    // POST: api/Orders
    // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
    [HttpPost]
    public async Task<ActionResult<Order>> PostOrder(Order order)
    {
        if (!await _context.Client.AnyAsync(c => c.Id == order.ClientId))
        {
            return BadRequest(new { message = $"Client with ID {order.ClientId} does not exist." });
        }

        _context.Order.Add(order);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetOrder), new { id = order.Id }, order);
    }

    // DELETE: api/Orders/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteOrder(int id)
    {
        var order = await _context.Order.FindAsync(id);
        if (order == null)
        {
            return NotFound();
        }

        _context.Order.Remove(order);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    private bool OrderExists(int id)
    {
        return _context.Order.Any(e => e.Id == id);
    }
}
