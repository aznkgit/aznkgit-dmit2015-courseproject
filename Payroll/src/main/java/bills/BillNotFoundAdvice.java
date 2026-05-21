package bills;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class BillNotFoundAdvice {

  @ExceptionHandler(BillNotFoundException.class)
  @ResponseStatus(HttpStatus.NOT_FOUND)
  String billNotFoundHandler(BillNotFoundException ex) {
    return ex.getMessage();
  }
}
