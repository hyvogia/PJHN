using System.ComponentModel.DataAnnotations;
using System.Net;
using System.Net.Mail;
using backend.Data;
using backend.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

[Route("api/[controller]")]
[ApiController]
public class ClientsController : ControllerBase
{
    private const string DefaultRecipientEmail = "vogiahy@gmail.com";

    private readonly ApplicationDbContext _context;
    private readonly IConfiguration _configuration;
    private readonly ILogger<ClientsController> _logger;

    public ClientsController(
        ApplicationDbContext context,
        IConfiguration configuration,
        ILogger<ClientsController> logger)
    {
        _context = context;
        _configuration = configuration;
        _logger = logger;
    }

    // GET: api/Clients
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Client>>> GetClient()
    {
        return await _context.Client.ToListAsync();
    }

    // GET: api/Clients/5
    [HttpGet("{id}")]
    public async Task<ActionResult<Client>> GetClient(int id)
    {
        var client = await _context.Client.FindAsync(id);

        if (client == null)
        {
            return NotFound();
        }

        return client;
    }

    // PUT: api/Clients/5
    // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
    [HttpPut("{id}")]
    public async Task<IActionResult> PutClient(int? id, Client client)
    {
        if (id != client.Id)
        {
            return BadRequest();
        }

        _context.Entry(client).State = EntityState.Modified;

        try
        {
            await _context.SaveChangesAsync();
        }
        catch (DbUpdateConcurrencyException)
        {
            if (!ClientExists(id))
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

    // POST: api/Clients
    // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
    [HttpPost]
    public async Task<ActionResult<Client>> PostClient(Client client)
    {
        _context.Client.Add(client);
        await _context.SaveChangesAsync();

        return CreatedAtAction("GetClient", new { id = client.Id }, client);
    }

    // POST: api/Clients/Contact
    [HttpPost("Contact")]
    public async Task<IActionResult> Contact([FromBody] ContactFormRequest request)
    {
        var senderName = request.Name.Trim();
        var senderEmail = request.Email.Trim();
        var subject = request.Subject.Trim();
        var bodyMessage = request.Message.Trim();

        if (!await _context.Client.AnyAsync(c => c.Email == senderEmail))
        {
            _context.Client.Add(new Client
            {
                Name = senderName,
                Email = senderEmail
            });
            await _context.SaveChangesAsync();
        }

        var emailSection = _configuration.GetSection("EmailSettings");
        var host = emailSection["Host"];
        var port = emailSection.GetValue("Port", 587);
        var enableSsl = emailSection.GetValue("EnableSsl", true);
        var username = emailSection["Username"];
        var password = emailSection["Password"];
        var fromEmail = string.IsNullOrWhiteSpace(emailSection["FromEmail"]) ? username : emailSection["FromEmail"];
        var toEmail = string.IsNullOrWhiteSpace(emailSection["ToEmail"]) ? DefaultRecipientEmail : emailSection["ToEmail"]!;

        if (string.IsNullOrWhiteSpace(host) ||
            string.IsNullOrWhiteSpace(username) ||
            string.IsNullOrWhiteSpace(password) ||
            string.IsNullOrWhiteSpace(fromEmail))
        {
            return StatusCode(StatusCodes.Status503ServiceUnavailable, new
            {
                message = "Email service is not configured. Set EmailSettings:Username, Password, and FromEmail in appsettings or user-secrets."
            });
        }

        try
        {
            using var mail = new MailMessage
            {
                From = new MailAddress(fromEmail),
                Subject = $"[PJHN Contact] {subject}",
                Body = $"Name: {senderName}\nEmail: {senderEmail}\n\nMessage:\n{bodyMessage}"
            };
            mail.To.Add(toEmail);
            mail.ReplyToList.Add(new MailAddress(senderEmail, senderName));

            using var smtp = new SmtpClient(host, port)
            {
                EnableSsl = enableSsl,
                Credentials = new NetworkCredential(username, password)
            };

            await smtp.SendMailAsync(mail);

            return Ok(new { message = "Your message has been sent successfully." });
        }
        catch (Exception ex)
        {
            _logger.LogError(ex, "Failed to send contact email to {Recipient}", toEmail);
            return StatusCode(StatusCodes.Status500InternalServerError, new
            {
                message = "Failed to send email. Please try again later."
            });
        }
    }

    // DELETE: api/Clients/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteClient(int? id)
    {
        var client = await _context.Client.FindAsync(id);
        if (client == null)
        {
            return NotFound();
        }

        _context.Client.Remove(client);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    private bool ClientExists(int? id)
    {
        return _context.Client.Any(e => e.Id == id);
    }
}

public class ContactFormRequest
{
    [Required]
    [StringLength(100)]
    public string Name { get; set; } = string.Empty;

    [Required]
    [EmailAddress]
    public string Email { get; set; } = string.Empty;

    [Required]
    [StringLength(200)]
    public string Subject { get; set; } = string.Empty;

    [Required]
    [StringLength(4000)]
    public string Message { get; set; } = string.Empty;
}
