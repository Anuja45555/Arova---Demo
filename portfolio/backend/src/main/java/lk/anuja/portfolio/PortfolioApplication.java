package lk.anuja.portfolio;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@SpringBootApplication
public class PortfolioApplication {
    public static void main(String[] args) { SpringApplication.run(PortfolioApplication.class, args); }

    @Bean
    WebMvcConfigurer cors(@Value("${app.cors.origins}") String[] origins) {
        return new WebMvcConfigurer() {
            @Override public void addCorsMappings(CorsRegistry r) {
                r.addMapping("/api/**").allowedOrigins(origins).allowedMethods("GET", "POST");
            }
        };
    }
}
