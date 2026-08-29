using COP_WebAPI.Data;
using COP_WebAPI.DTOs.Activity;
using COP_WebAPI.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace COP_WebAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ActivityController : Controller
    {
        
        private readonly ApplicationDbContext _context;

        [HttpGet]
        public async Task<ActionResult<IEnumerable<ActivityDto>>> GetActivities()
        {
            var activities = await _context.Activities
                .Select(activity => new ActivityDto
                {
                    ActivityId = activity.ActivityId,
                    Title = activity.Title,
                    Description = activity.Description,
                    ActivityDate = activity.ActivityDate,
                    StartTime = activity.StartTime,
                    EndTime = activity.EndTime,
                    MinAge = activity.MinAge,
                    MaxAge = activity.MaxAge,
                    Location = activity.Location,
                    Latitude = activity.Latitude,
                    Longitude = activity.Longitude,
                    SourceId = activity.SourceId,
                    ExternalActivityId = activity.ExternalActivityId,
                    CreatedDate = activity.CreatedDate,
                    LastUpdatedDate = activity.LastUpdatedDate
                })
                .ToListAsync();

            return Ok(activities);
        }

        // GET: api/Activity/1
        [HttpGet("{id}")]
        public async Task<ActionResult<ActivityDto>> GetActivity(int id)
        {
            var activity = await _context.Activities
                .Where(activity => activity.ActivityId == id)
                .Select(activity => new ActivityDto
                {
                    ActivityId = activity.ActivityId,
                    Title = activity.Title,
                    Description = activity.Description,
                    ActivityDate = activity.ActivityDate,
                    StartTime = activity.StartTime,
                    EndTime = activity.EndTime,
                    MinAge = activity.MinAge,
                    MaxAge = activity.MaxAge,
                    Location = activity.Location,
                    Latitude = activity.Latitude,
                    Longitude = activity.Longitude,
                    SourceId = activity.SourceId,
                    ExternalActivityId = activity.ExternalActivityId,
                    CreatedDate = activity.CreatedDate,
                    LastUpdatedDate = activity.LastUpdatedDate
                })
                .FirstOrDefaultAsync();

            if (activity == null)
            {
                return NotFound();
            }

            return Ok(activity);
        }

        // POST: api/Activity
        [HttpPost]
        public async Task<ActionResult<ActivityDto>> CreateActivity(
            ActivityRequestDto dto)
        {
            // Check whether ActivitySource exists
            var sourceExists = await _context.ActivitySources
                .AnyAsync(source => source.SourceId == dto.SourceId);

            if (!sourceExists)
            {
                return BadRequest("Activity source does not exist.");
            }

            var activity = new Activity
            {
                Title = dto.Title,
                Description = dto.Description,
                ActivityDate = dto.ActivityDate,
                StartTime = dto.StartTime,
                EndTime = dto.EndTime,
                MinAge = dto.MinAge,
                MaxAge = dto.MaxAge,
                Location = dto.Location,
                Latitude = dto.Latitude,
                Longitude = dto.Longitude,
                SourceId = dto.SourceId,
                ExternalActivityId = dto.ExternalActivityId,
                CreatedDate = DateTime.UtcNow,
                LastUpdatedDate = DateTime.UtcNow
            };

            _context.Activities.Add(activity);

            await _context.SaveChangesAsync();

            var activityDto = new ActivityDto
            {
                ActivityId = activity.ActivityId,
                Title = activity.Title,
                Description = activity.Description,
                ActivityDate = activity.ActivityDate,
                StartTime = activity.StartTime,
                EndTime = activity.EndTime,
                MinAge = activity.MinAge,
                MaxAge = activity.MaxAge,
                Location = activity.Location,
                Latitude = activity.Latitude,
                Longitude = activity.Longitude,
                SourceId = activity.SourceId,
                ExternalActivityId = activity.ExternalActivityId,
                CreatedDate = activity.CreatedDate,
                LastUpdatedDate = activity.LastUpdatedDate
            };

            return CreatedAtAction(
                nameof(GetActivity),
                new { id = activity.ActivityId },
                activityDto);
        }

        // PUT: api/Activity/1
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateActivity(
            int id,
            ActivityRequestDto dto)
        {
            var activity = await _context.Activities
                .FirstOrDefaultAsync(activity => activity.ActivityId == id);

            if (activity == null)
            {
                return NotFound();
            }

            // Check whether ActivitySource exists
            var sourceExists = await _context.ActivitySources
                .AnyAsync(source => source.SourceId == dto.SourceId);
            if (!sourceExists)
            {
                return BadRequest("Activity source does not exist.");
            }

            activity.Title = dto.Title;
            activity.Description = dto.Description;
            activity.ActivityDate = dto.ActivityDate;
            activity.StartTime = dto.StartTime;
            activity.EndTime = dto.EndTime;
            activity.MinAge = dto.MinAge;
            activity.MaxAge = dto.MaxAge;
            activity.Location = dto.Location;
            activity.Latitude = dto.Latitude;
            activity.Longitude = dto.Longitude;
            activity.SourceId = dto.SourceId;
            activity.ExternalActivityId = dto.ExternalActivityId;
            activity.LastUpdatedDate = DateTime.UtcNow;
            await _context.SaveChangesAsync();

            return NoContent();
        }
        // DELETE: api/Activity/1
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteActivity(int id)
        {
            var activity = await _context.Activities
                .FirstOrDefaultAsync(activity => activity.ActivityId == id);

            if (activity == null)
            {
                return NotFound();
            }

            _context.Activities.Remove(activity);

            await _context.SaveChangesAsync();

            return NoContent();
        }

    }
}
