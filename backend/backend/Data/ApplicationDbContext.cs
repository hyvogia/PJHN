using Microsoft.EntityFrameworkCore;
using backend.Models;

namespace backend.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }

        public DbSet<Client> Client { get; set; } = default!;
        public DbSet<Label> Label { get; set; } = default!;
        public DbSet<Order> Order { get; set; } = default!;
        public DbSet<Shipment> Shipment { get; set; } = default!;
        public DbSet<ShippingMark> ShippingMark { get; set; } = default!;
    }
}
