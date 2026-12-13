package lk.anuja.portfolio;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.util.List;
import java.util.Map;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class ApiController {
    public record ContactRequest(@NotBlank @Size(max = 100) String name, @NotBlank @Email String email, @NotBlank @Size(max = 2000) String message) {}
    public record Project(int id, String title, String meta, String description, List<String> tags, String icon, String bg, List<String> filters) {}

    private final ContactRepository repo;
    public ApiController(ContactRepository repo) { this.repo = repo; }

    @GetMapping("/projects")
    public List<Project> projects() {
        return List.of(
            new Project(1, "Quality Education Project", "Academic Project · 2025",
                "Contributed to a project focused on promoting quality education by identifying educational challenges and exploring solutions to improve access to learning resources, enhance learning experiences, and support inclusive and equitable education.",
                List.of("HTML", "CSS", "JavaScript"), "🎓", "linear-gradient(135deg,#f59e0b,#ec4899)", List.of("js")),
            new Project(2, "SafariSync LK – Wildlife Safari Management System", "ATP – WildoraLK Team Project · 2026",
                "Developing a wildlife safari management system to reduce jeep overcrowding and promote responsible wildlife tourism in Yala National Park. The system focuses on fair sighting queues, GPS tracking, offline support, and a ranger dashboard.",
                List.of("React", "TypeScript", "Node.js", "Express.js", "PostgreSQL", "Python", "FastAPI", "Socket.IO", "Git", "GitHub"), "🦁", "linear-gradient(135deg,#10b981,#3b82f6)", List.of("react", "js", "python", "pg")),
            new Project(3, "Dynamic Portfolio & CMS Web Application", "Personal Project · 2026",
                "Developed a responsive travel management platform by translating Figma designs into interactive React components. Built Spring Boot REST APIs and integrated Supabase PostgreSQL for dynamic content delivery and data storage.",
                List.of("React", "Spring Boot", "Java", "JavaScript", "CSS", "MySQL", "Python", "Machine Learning", "REST API", "Git", "GitHub"), "🧭", "linear-gradient(135deg,#8b5cf6,#22d3ee)", List.of("react", "java", "js", "python", "pg")));
    }

    @PostMapping("/contact")
    public ResponseEntity<Map<String, String>> contact(@Valid @RequestBody ContactRequest r) {
        repo.save(new ContactMessage(r.name(), r.email(), r.message()));
        return ResponseEntity.status(201).body(Map.of("status", "received"));
    }
}
