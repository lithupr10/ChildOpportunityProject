using COP_WebAPI.Data;
using COP_WebAPI.DTOs.ActivitySource;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace COP_WebAPI.Controllers
{
    public class ActivitySourceController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }

        private readonly ApplicationDbContext _context;

        public ActivitySourceController(ApplicationDbContext context)
        {
            _context = context;
        }
        // GET: api/activitysources
        [HttpGet]
        public async Task<ActionResult<IEnumerable<ActivitySourceDto>>> GetActivitySources()
        {
            var sources = await _context.ActivitySources
                .Select(source => new ActivitySourceDto
                {
                    ActivitySourceId = source.SourceId,
                    SourceName = source.SourceName,
                    SourceType = source.SourceType,
                    Website = source.WebsiteUrl
                })
                .ToListAsync();

            return Ok(sources);
        }

        // GET: api/activitysources/1
        [HttpGet("{id}")]
        public async Task<ActionResult<ActivitySourceDto>> GetActivitySource(int id)
        {
            var source = await _context.ActivitySources
                .Where(source => source.SourceId == id)
                .Select(source => new ActivitySourceDto
                {
                    ActivitySourceId = source.SourceId,
                    SourceName = source.SourceName,
                    SourceType = source.SourceType,
                    Website = source.WebsiteUrl
                })
                .FirstOrDefaultAsync();

            if (source == null)
            {
                return NotFound();
            }

            return Ok(source);
        }

        // POST: api/activitysources
        [HttpPost]
        public async Task<ActionResult<ActivitySourceDto>> CreateActivitySource(
        ActivitySourceRequestDto dto)
        {
            var source = new Models.ActivitySource
            {
                SourceName = dto.SourceName,
                SourceType = dto.SourceType,
                WebsiteUrl = dto.Website?.ToString() ?? string.Empty
            };

            _context.ActivitySources.Add(source);

            await _context.SaveChangesAsync();

            var result = new ActivitySourceDto
            {
                ActivitySourceId = source.SourceId,
                SourceName = source.SourceName,
                SourceType = source.SourceType,
                Website = source.WebsiteUrl
            };

            return CreatedAtAction(
            nameof(GetActivitySource),
            new { id = source.SourceId },
            result);
        }

        // PUT: api/activitysources/1
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateActivitySource(
         int id,
         ActivitySourceRequestDto dto)
        {
            var source = await _context.ActivitySources.FindAsync(id);

            if (source == null)
            {
                return NotFound();
            }

            source.SourceName = dto.SourceName;
            source.SourceType = dto.SourceType;
            source.WebsiteUrl = dto.Website?.ToString() ?? string.Empty;

            await _context.SaveChangesAsync();

            return NoContent();
        }

        // DELETE: api/activitysources/1
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteActivitySource(int id)
        {
            var source = await _context.ActivitySources.FindAsync(id);

            if (source == null)
            {
                return NotFound();
            }

            _context.ActivitySources.Remove(source);

            await _context.SaveChangesAsync();

            return NoContent();
        }


    }
}
