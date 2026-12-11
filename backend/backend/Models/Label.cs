using System.ComponentModel.DataAnnotations;

namespace backend.Models
{
    public class Label
    {
        public int Id { get; set; }

        [Required]
        public string Name { get; set; } = string.Empty;

        public string Description { get; set; } = string.Empty;

        [Required]
        public int OrderId { get; set; }

        public Order? Order { get; set; }

        public string FilePath { get; set; } = string.Empty;
    }
}
