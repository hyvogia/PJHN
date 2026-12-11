using Microsoft.EntityFrameworkCore;
using backend.Models;

namespace backend.Data
{
    public static class SeedData
    {
        public static void Initialize(IApplicationBuilder app)
        {
            using var scope = app.ApplicationServices.CreateScope();
            var context = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();

            context.Database.Migrate();

            if (!context.Client.Any())
            {
                context.Client.AddRange(
                    new Client { Name = "Client A", Email = "a@client.com", Phone = "1234567890", Address = "Address A" },
                    new Client { Name = "Client B", Email = "b@client.com", Phone = "0987654321", Address = "Address B" }
                );
            }

            context.SaveChanges();
        }
    }
}
