namespace COP_WebAPI.DTOs.Activity
{
    public class ActivityDto
    {
        public int ActivityId { get; set; }

        public string Title { get; set; } = string.Empty;

        public string Description { get; set; } = string.Empty;

        public DateTime ActivityDate { get; set; }

        public TimeSpan StartTime { get; set; }

        public TimeSpan EndTime { get; set; }

        public int MinAge { get; set; }

        public int MaxAge { get; set; }

        public string Location { get; set; } = string.Empty;

        public decimal Latitude { get; set; }

        public decimal Longitude { get; set; }

        public int SourceId { get; set; }

        public string ExternalActivityId { get; set; } = string.Empty;

        public DateTime CreatedDate { get; set; }

        public DateTime LastUpdatedDate { get; set; }
    }
}