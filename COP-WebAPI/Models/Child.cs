namespace COP_WebAPI.Models
{
    public class Child
    {
        public int ChildId { get; set; }

        public int UserId { get; set; }

        public string FirstName { get; set; } = string.Empty;

        public DateTime DateOfBirth { get; set; }

        public string Gender { get; set; } = string.Empty;

        public DateTime CreatedDate { get; set; }

        // Navigation property
        public User User { get; set; } = null!;
    }
}
