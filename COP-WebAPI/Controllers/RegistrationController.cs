using COP_WebAPI.Data;
using COP_WebAPI.DTOs.Registration;
using COP_WebAPI.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace COP_WebAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class RegistrationController : Controller
    {

        private readonly ApplicationDbContext _context;

        public RegistrationController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/Registration
        [HttpGet]
        public async Task<ActionResult<IEnumerable<RegistrationResponseDto>>> GetRegistrations()
        {
            var registrations = await _context.Registrations
                .Select(registration => new RegistrationDto
                {
                    RegistrationId = registration.RegistrationId,
                    ChildId = registration.ChildId,
                    ActivityId = registration.ActivityId,
                    RegisteredDate = registration.RegisteredDate,
                    Status = registration.Status
                })
                .ToListAsync();

            return Ok(registrations);
        }

        // GET: api/Registration/1
        [HttpGet("{id}")]
        public async Task<ActionResult<RegistrationResponseDto>> GetRegistration(int id)
        {
            var registration = await _context.Registrations
                .Where(registration => registration.RegistrationId == id)
                .Select(registration => new RegistrationDto
                {
                    RegistrationId = registration.RegistrationId,
                    ChildId = registration.ChildId,
                    ActivityId = registration.ActivityId,
                    RegisteredDate = registration.RegisteredDate,
                    Status = registration.Status
                })
                .FirstOrDefaultAsync();

            if (registration == null)
            {
                return NotFound();
            }
            return Ok(registration);
        }

        // POST: api/Registration
        [HttpPost]
        public async Task<ActionResult<RegistrationResponseDto>> CreateRegistration(
            RegistrationDto dto)
        {
            // Check child exists
            var childExists = await _context.Children
                .AnyAsync(child => child.ChildId == dto.ChildId);

            if (!childExists)
            {
                return BadRequest("Child does not exist.");
            }

            // Check activity exists
            var activityExists = await _context.Activities
                .AnyAsync(activity => activity.ActivityId == dto.ActivityId);

            if (!activityExists)
            {
                return BadRequest("Activity does not exist.");
            }

            // Check duplicate registration
            var alreadyRegistered = await _context.Registrations
                .AnyAsync(registration =>
                    registration.ChildId == dto.ChildId &&
                    registration.ActivityId == dto.ActivityId);

            if (alreadyRegistered)
            {
                return Conflict("Child is already registered for this activity.");
            }

            var registration = new Registration
            {
                ChildId = dto.ChildId,
                ActivityId = dto.ActivityId,
                RegisteredDate = DateTime.UtcNow,
                Status = string.IsNullOrWhiteSpace(dto.Status)
                ? "Registered"
                    : dto.Status
            };

            _context.Registrations.Add(registration);

            await _context.SaveChangesAsync();

            var response = new RegistrationDto
            {
                RegistrationId = registration.RegistrationId,
                ChildId = registration.ChildId,
                ActivityId = registration.ActivityId,
                RegisteredDate = registration.RegisteredDate,
                Status = registration.Status
            };
            return CreatedAtAction(
                           nameof(GetRegistration),
                           new { id = registration.RegistrationId },
                           response);
        }

        // PUT: api/Registration/1
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateRegistration(
            int id,
            RegistrationDto dto)
        {
            var registration = await _context.Registrations
                .FirstOrDefaultAsync(registration =>
                    registration.RegistrationId == id);

            if (registration == null)
            {
                return NotFound();
            }

            registration.ChildId = dto.ChildId;
            registration.ActivityId = dto.ActivityId;
            registration.Status = dto.Status;
            await _context.SaveChangesAsync();

            return NoContent();
        }
        // DELETE: api/Registration/1
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteRegistration(int id)
        {
            var registration = await _context.Registrations
                .FirstOrDefaultAsync(registration =>
                    registration.RegistrationId == id);

            if (registration == null)
            {
                return NotFound();
            }

            _context.Registrations.Remove(registration);

            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
    }
