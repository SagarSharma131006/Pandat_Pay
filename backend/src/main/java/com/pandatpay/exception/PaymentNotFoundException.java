package com.pandatpay.exception;

public class PaymentNotFoundException extends RuntimeException {
    public PaymentNotFoundException(String id) {
        super("Payment with ID '" + id + "' was not found.");
    }
}
