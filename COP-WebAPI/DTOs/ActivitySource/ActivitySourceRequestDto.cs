namespace COP_WebAPI.DTOs.ActivitySource
{
    public class ActivitySourceRequestDto
    {
        public string SourceName { get; set; } = string.Empty;

        public string SourceType { get; set; } = string.Empty;

        public string? Website { get; set; }
    }
}
