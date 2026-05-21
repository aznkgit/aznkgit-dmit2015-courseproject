package bills;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import java.time.LocalDate;

@Configuration
public class LoadDatabase {

  private static final Logger log = LoggerFactory.getLogger(LoadDatabase.class);

  @Bean
  CommandLineRunner initDatabase(BillRepository repository) {

    return args -> {
      // Preloading Bill data
      log.info("Preloading " + repository.save(new Bill("Bilbo Baggins", LocalDate.of(2025, 5, 1), false, 150.0)));
      log.info("Preloading " + repository.save(new Bill("Frodo Baggins", LocalDate.of(2025, 6, 1), true, 350.0)));
    };
  }
}
