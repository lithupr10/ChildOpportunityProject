namespace COP_WebAPI.DTOs.Child
{
    public class ChildDto
    {
        public int ChildId { get; set; }
        public string FirstName { get; set; } = string.Empty;

        public DateTime DateOfBirth { get; set; }

        public int UserId { get; set; }
    }
}
