using COP_WebAPI.Models;
using Microsoft.EntityFrameworkCore;

namespace COP_WebAPI.Data
{
    public class ApplicationDbContext :DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options)
        {
        }

        public DbSet<User> Users => Set<User>();

        public DbSet<Child> Children => Set<Child>();

        public DbSet<Activity> Activities => Set<Activity>();

        public DbSet<Registration> Registrations => Set<Registration>();

        public DbSet<ActivitySource> ActivitySources => Set<ActivitySource>();

        public DbSet<Notification> Notifications => Set<Notification>();

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);

            modelBuilder.Entity<ActivitySource>()
                .HasKey(x => x.SourceId);

            modelBuilder.Entity<Activity>()
                .HasOne(x => x.ActivitySource)
                .WithMany(x => x.Activities)
                .HasForeignKey(x => x.SourceId)
                .OnDelete(DeleteBehavior.Restrict);
        }
    }
}
