package bills;

import java.util.Objects;
import java.time.LocalDate;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.Id;

@Entity
public class Bill {

  private @Id
  @GeneratedValue Long billId;
  private String payeeName;
  private LocalDate paymentDue;
  private boolean paid;
  private double paymentAmount;

  // Default constructor
  public Bill() {}

  // Constructor to initialize the bill details
  public Bill(String payeeName, LocalDate paymentDue, boolean paid, double paymentAmount) {
    this.payeeName = payeeName;
    this.paymentDue = paymentDue;
    this.paid = paid;
    this.paymentAmount = paymentAmount;
  }

  // Getter for billId
  public Long getBillId() {
    return this.billId;
  }

  // Getter for payeeName
  public String getPayeeName() {
    return this.payeeName;
  }

  // Getter for paymentDue
  public LocalDate getPaymentDue() {
    return this.paymentDue;
  }

  // Getter for paid status
  public boolean isPaid() {
    return this.paid;
  }

  // Setter for billId
  public void setBillId(Long billId) {
    this.billId = billId;
  }

  // Setter for payeeName
  public void setPayeeName(String payeeName) {
    this.payeeName = payeeName;
  }

  // Setter for paymentDue
  public void setPaymentDue(LocalDate paymentDue) {
    this.paymentDue = paymentDue;
  }

  // Setter for paid status
  public void setPaid(boolean paid) {
    this.paid = paid;
  }

  // Getter and Setter for payment amount
  public double getPaymentAmount() {
    return this.paymentAmount;
  }

  public void setPaymentAmount(double paymentAmount) {
    this.paymentAmount = paymentAmount;
  }

  @Override
  public boolean equals(Object o) {
    if (this == o) return true;
    if (!(o instanceof Bill)) return false;
    Bill bill = (Bill) o;
    return paid == bill.paid &&
            Double.compare(bill.paymentAmount, paymentAmount) == 0 &&
            Objects.equals(billId, bill.billId) &&
            Objects.equals(payeeName, bill.payeeName) &&
            Objects.equals(paymentDue, bill.paymentDue);
  }

  @Override
  public int hashCode() {
    return Objects.hash(billId, payeeName, paymentDue, paid, paymentAmount);
  }

  @Override
  public String toString() {
    return "Bill{" +
            "billId=" + billId +
            ", payeeName='" + payeeName + '\'' +
            ", paymentDue=" + paymentDue +
            ", paid=" + paid +
            ", paymentAmount=" + paymentAmount + '}';
  }
}
