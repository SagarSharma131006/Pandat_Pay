package com.pandatpay.service;

import com.pandatpay.dto.InitiatePaymentRequest;
import com.pandatpay.dto.PaymentResponse;

import java.util.List;

public interface PaymentService {

    List<PaymentResponse> getAllPayments();

    PaymentResponse getPaymentById(String id);

    PaymentResponse initiatePayment(InitiatePaymentRequest request);

    PaymentResponse processPayment(String id, boolean success);

    PaymentResponse refundPayment(String id);
}
