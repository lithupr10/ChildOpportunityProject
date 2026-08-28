namespace COP_WebAPI.Models
{
    public class Registration
    {
        public int RegistrationId { get; set; }

        public int ChildId { get; set; }

        public int ActivityId { get; set; }

        public DateTime RegisteredDate { get; set; }

        public string Status { get; set; } = string.Empty;

        // Navigation properties
        public Child Child { get; set; } = null!;

        public Activity Activity { get; set; } = null!;
    }
}
