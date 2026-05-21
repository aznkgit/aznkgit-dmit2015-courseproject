package bills;

public class BillNotFoundException extends RuntimeException {

  public BillNotFoundException(Long id) {
    super("Could not find bill " + id);
  }
}
