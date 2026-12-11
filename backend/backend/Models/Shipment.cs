using System.ComponentModel.DataAnnotations;

namespace backend.Models
{
    public class Shipment
    {
        public int Id { get; set; }

        [Required]
        public int OrderId { get; set; }

        public Order? Order { get; set; }

        public string ShippingMark { get; set; } = string.Empty;

        public DateTime ShippedDate { get; set; } = DateTime.UtcNow;
    }
}
