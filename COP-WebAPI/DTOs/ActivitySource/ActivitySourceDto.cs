namespace COP_WebAPI.DTOs.ActivitySource
{
    public class ActivitySourceDto
    {
        public int ActivitySourceId { get; set; }

        public string SourceName { get; set; } = string.Empty;

        public string SourceType { get; set; } = string.Empty;

        public string Website { get; set; } = string.Empty;
    }
}
