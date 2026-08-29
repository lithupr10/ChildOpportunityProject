namespace COP_WebAPI.DTOs.Notification
{
    public class NotificationDto
    {
        public int NotificationId { get; set; }

        public int RegistrationId { get; set; }

        public DateTime NotificationDate { get; set; }

        public DateTime? SentDate { get; set; }

        public string Status { get; set; } = string.Empty;
    }
}
