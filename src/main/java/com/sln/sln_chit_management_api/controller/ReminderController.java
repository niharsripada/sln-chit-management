package com.sln.sln_chit_management_api.controller;

import com.sln.sln_chit_management_api.entity.Customer;
import com.sln.sln_chit_management_api.entity.Payment;
import com.sln.sln_chit_management_api.repository.CustomerRepository;
import com.sln.sln_chit_management_api.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.List;

@RestController
@RequestMapping("/reminders")
@CrossOrigin(origins = "*")
public class ReminderController {

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private PaymentRepository paymentRepository;

    @GetMapping("/whatsapp/{customerId}")
    public String sendWhatsappReminder(
            @PathVariable Long customerId) {

        Customer customer = customerRepository
                .findById(customerId)
                .orElseThrow(() ->
                        new RuntimeException(
                                "Customer Not Found"));

        List<Payment> payments =
                paymentRepository.findByCustomerId(customerId);

        String message;

        if (payments != null && !payments.isEmpty()) {

            Payment payment =
                    payments.get(payments.size() - 1);

            if ("PAID".equalsIgnoreCase(
                    payment.getStatus())) {

                message =
                        "Dear "
                                + customer.getCustomerName()
                                + "\n\n"
                                + "Greetings from SLN Chit Management.\n\n"
                                + "Thank you for successfully paying your chit installment.\n\n"
                                + "Payment Details:\n"
                                + "Amount : ₹"
                                + payment.getAmount()
                                + "\n"
                                + "Month : "
                                + payment.getPaymentMonth()
                                + "\n"
                                + "Payment Date : "
                                + payment.getPaymentDate()
                                + "\n"
                                + "Status : PAID\n\n"
                                + "We appreciate your timely payment.\n\n"
                                + "Regards,\n"
                                + "SLN Chit Management";

            } else {

                message =
                        "Dear "
                                + customer.getCustomerName()
                                + "\n\n"
                                + "Greetings from SLN Chit Management.\n\n"
                                + "Your chit installment payment is pending.\n\n"
                                + "Payment Details:\n"
                                + "Amount : ₹"
                                + payment.getAmount()
                                + "\n"
                                + "Month : "
                                + payment.getPaymentMonth()
                                + "\n"
                                + "Due Date : "
                                + payment.getPaymentDate()
                                + "\n"
                                + "Status : PENDING\n\n"
                                + "Kindly make the payment at the earliest.\n\n"
                                + "Regards,\n"
                                + "SLN Chit Management";
            }

        } else {

            message =
                    "Dear "
                            + customer.getCustomerName()
                            + "\n\n"
                            + "Greetings from SLN Chit Management.\n\n"
                            + "No payment records found.\n\n"
                            + "Regards,\n"
                            + "SLN Chit Management";
        }

        return "https://wa.me/91"
                + customer.getPhone()
                + "?text="
                + URLEncoder.encode(
                        message,
                        StandardCharsets.UTF_8
                );
    }
}