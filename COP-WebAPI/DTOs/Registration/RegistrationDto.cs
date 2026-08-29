namespace COP_WebAPI.DTOs.Registration
{
    public class RegistrationDto
    {
        public int RegistrationId { get; set; }

        public int ChildId { get; set; }

        public int ActivityId { get; set; }

        public DateTime RegisteredDate { get; set; }

        public string Status { get; set; } = string.Empty;
    }
}
