package bills;

import java.util.List;

import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "http://localhost:3000") // Allow React dev server
@RestController
public class BillController {

  private final BillRepository repository;

  public BillController(BillRepository repository) {
    this.repository = repository;
  }

  // Aggregate root
  // Get all bills
  @GetMapping("/restapi/BillDtos")
  List<Bill> all() {
    return repository.findAll();
  }

  // Add a new bill
  @PostMapping("/restapi/BillDtos")
  Bill newBill(@RequestBody Bill newBill) {
    return repository.save(newBill);
  }

  // Get a single bill by ID
  @GetMapping("/restapi/BillDtos/{id}")
  Bill one(@PathVariable Long id) {
    return repository.findById(id)
            .orElseThrow(() -> new BillNotFoundException(id));
  }

  // Update an existing bill
  @PutMapping("/restapi/BillDtos/{id}")
  Bill replaceBill(@RequestBody Bill newBill, @PathVariable Long id) {
    return repository.findById(id)
            .map(bill -> {
              bill.setPayeeName(newBill.getPayeeName());
              bill.setPaymentDue(newBill.getPaymentDue());
              bill.setPaid(newBill.isPaid());
              return repository.save(bill);
            })
            .orElseGet(() -> {
              newBill.setBillId(id);
              return repository.save(newBill);
            });
  }

  // Delete a bill
  @DeleteMapping("/restapi/BillDtos/{id}")
  void deleteBill(@PathVariable Long id) {
    repository.deleteById(id);
  }
}
