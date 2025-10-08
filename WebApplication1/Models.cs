namespace WebApplication1.Models;

public class Models
{
    public int Id { get; set; }
    public string FirstName { get; set; } = "";
    public string LastName { get; set; } = "";
    public string City { get; set; } = "";
    public DateTime EntryDate { get; set; } = DateTime.Now;
}