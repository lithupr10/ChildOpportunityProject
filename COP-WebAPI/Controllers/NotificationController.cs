using COP_WebAPI.Data;
using COP_WebAPI.DTOs.Notification;
using COP_WebAPI.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace COP_WebAPI.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class NotificationController : Controller
    {
      

        private readonly ApplicationDbContext _context;

        public NotificationController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/Notification
        [HttpGet]
        public async Task<ActionResult<IEnumerable<NotificationResponseDto>>> GetNotifications()
        {
            var notifications = await _context.Notifications
                .Select(notification => new NotificationDto
                {
                    NotificationId = notification.NotificationId,
                    RegistrationId = notification.RegistrationId,
                    NotificationDate = notification.NotificationDate,
                    SentDate = notification.SentDate,
                    Status = notification.Status
                })
                .ToListAsync();

            return Ok(notifications);
        }

        // GET: api/Notification/1
        [HttpGet("{id}")]
        public async Task<ActionResult<NotificationResponseDto>> GetNotification(int id)
        {
            var notification = await _context.Notifications
                .Where(notification => notification.NotificationId == id)
                .Select(notification => new NotificationDto
                {
                    NotificationId = notification.NotificationId,
                    RegistrationId = notification.RegistrationId,
                    NotificationDate = notification.NotificationDate,
                    SentDate = notification.SentDate,
                    Status = notification.Status
                })
                .FirstOrDefaultAsync();

            if (notification == null)
            {
                return NotFound();
            }
            return Ok(notification);
        }

        // POST: api/Notification
        [HttpPost]
        public async Task<ActionResult<NotificationResponseDto>> CreateNotification(
            NotificationDto dto)
        {
            // Check registration exists
            var registrationExists = await _context.Registrations
                .AnyAsync(registration =>
                    registration.RegistrationId == dto.RegistrationId);

            if (!registrationExists)
            {
                return BadRequest("Registration does not exist.");
            }

            var notification = new Notification
            {
                RegistrationId = dto.RegistrationId,
                NotificationDate = DateTime.UtcNow,
                SentDate = null,
                Status = string.IsNullOrWhiteSpace(dto.Status)
                ? "Pending"
                    : dto.Status
            };

            _context.Notifications.Add(notification);

            await _context.SaveChangesAsync();

            var response = new NotificationDto
            {
                NotificationId = notification.NotificationId,
                RegistrationId = notification.RegistrationId,
                NotificationDate = notification.NotificationDate,
                SentDate = notification.SentDate,
                Status = notification.Status
            };
            return CreatedAtAction(
                nameof(GetNotification),
                new { id = notification.NotificationId },
                response);
        }
        // PUT: api/Notification/1
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateNotification(
            int id,
            NotificationDto dto)
        {
            var notification = await _context.Notifications
                .FirstOrDefaultAsync(notification =>
                    notification.NotificationId == id);

            if (notification == null)
            {
                return NotFound();
            }

            // Check registration exists
            var registrationExists = await _context.Registrations
                .AnyAsync(registration =>
                    registration.RegistrationId == dto.RegistrationId);
            if (!registrationExists)
            {
                return BadRequest("Registration does not exist.");
            }

            notification.RegistrationId = dto.RegistrationId;
            notification.Status = dto.Status;

            await _context.SaveChangesAsync();

            return NoContent();
        }
        // DELETE: api/Notification/1
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteNotification(int id)
        {
            var notification = await _context.Notifications
                .FirstOrDefaultAsync(notification =>
                    notification.NotificationId == id);

            if (notification == null)
            {
                return NotFound();
            }

            _context.Notifications.Remove(notification);

            await _context.SaveChangesAsync();

            return NoContent();
        }

    }
}
