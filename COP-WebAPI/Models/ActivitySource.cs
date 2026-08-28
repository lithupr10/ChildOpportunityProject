namespace COP_WebAPI.Models
{
    public class ActivitySource
    {
        public int SourceId { get; set; }

        public string SourceName { get; set; } = string.Empty;

        public string WebsiteUrl { get; set; } = string.Empty;

        public string SourceType { get; set; } = string.Empty;

        public bool IsActive { get; set; }

        public DateTime? LastSyncDate { get; set; }

        // Navigation property
        public ICollection<Activity> Activities { get; set; }
            = new List<Activity>();
    }
}
