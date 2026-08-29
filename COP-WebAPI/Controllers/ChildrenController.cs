using COP_WebAPI.Data;
using COP_WebAPI.DTOs.Child;
using COP_WebAPI.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace COP_WebAPI.Controllers
{
    public class ChildrenController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }

        private readonly ApplicationDbContext _context;

        public ChildrenController(ApplicationDbContext context)
        {
            _context = context;
        }

        // GET: api/children
        [HttpGet]
        public async Task<ActionResult<IEnumerable<ChildDto>>> GetChildren()
        {
            var children = await _context.Children
                .Select(child => new ChildDto
                {
                    ChildId = child.ChildId,
                    FirstName = child.FirstName,
                    DateOfBirth = child.DateOfBirth,
                    UserId = child.UserId
                })
                .ToListAsync();

            return Ok(children);
        }

        // GET: api/children/1
        // GET: api/children/1
        [HttpGet("{id}")]
        public async Task<ActionResult<ChildDto>> GetChild(int id)
        {
            var child = await _context.Children
                .Where(child => child.ChildId == id)
                .Select(child => new ChildDto
                {
                    ChildId = child.ChildId,
                    FirstName = child.FirstName,
                    DateOfBirth = child.DateOfBirth,
                    UserId = child.UserId
                })
                .FirstOrDefaultAsync();

            if (child == null)
            {
                return NotFound();
            }
            return Ok(child);
        }

        // POST: api/children
        [HttpPost]
        public async Task<ActionResult<ChildDto>> CreateChild(
            ChildRequestDto dto)
        {
            var child = new Child
            {
                FirstName = dto.FirstName,
                DateOfBirth = dto.DateOfBirth,
                UserId = dto.UserId
            };

            _context.Children.Add(child);

            await _context.SaveChangesAsync();

            var childDto = new ChildDto
            {
                ChildId = child.ChildId,
                FirstName = child.FirstName,
                DateOfBirth = child.DateOfBirth,
                UserId = child.UserId
            };

            return CreatedAtAction(
            nameof(GetChild),
            new { id = child.ChildId },
            childDto);
        }

        // PUT: api/children/1
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateChild(
        int id,
        ChildRequestDto dto)
        {
            var child = await _context.Children.FindAsync(id);

            if (child == null)
            {
                return NotFound();
            }

            child.FirstName = dto.FirstName;
            child.DateOfBirth = dto.DateOfBirth;
            child.UserId = dto.UserId;

            await _context.SaveChangesAsync();

            return NoContent();
        }
        // DELETE: api/children/1
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteChild(int id)
        {
            var child = await _context.Children.FindAsync(id);

            if (child == null)
            {
                return NotFound();
            }

            _context.Children.Remove(child);

            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}
