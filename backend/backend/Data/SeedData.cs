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

            if (!context.ShippingMark.Any())
            {
                context.ShippingMark.Add(
                    new ShippingMark
                    {
                        CartonNumber = 1,
                        BuyerCartonNumber = 1,
                        StylePPJ = "PPJ-2026-01",
                        Brand = "PJHN",
                        Description = "Men's Cotton T-Shirt",
                        Fab = "100% Cotton",
                        ColorName = "Navy Blue",
                        SizeS = 10,
                        SizeM = 15,
                        SizeL = 15,
                        SizeXL = 10,
                        TotalQuantity = 50,
                        CartonQuantity = 1,
                        TotalPieces = 50,
                        TotalNetWeight = 12.5,
                        TotalGrossWeight = 14.0,
                        Dimension = "60x40x30"
                    }
                );
            }

            context.SaveChanges();
        }
    }
}
