namespace COP_WebAPI.Models
{
    public class Notification
    {
        public int NotificationId { get; set; }

        public int RegistrationId { get; set; }

        public DateTime NotificationDate { get; set; }

        public DateTime? SentDate { get; set; }

        public string Status { get; set; } = string.Empty;

        // Navigation property
        public Registration Registration { get; set; } = null!;
    }
}
