package com.pandatpay.service.impl;

import com.pandatpay.dto.InitiatePaymentRequest;
import com.pandatpay.dto.PaymentResponse;
import com.pandatpay.exception.InvalidPaymentOperationException;
import com.pandatpay.exception.PaymentNotFoundException;
import com.pandatpay.model.Payment;
import com.pandatpay.model.PaymentStatus;
import com.pandatpay.repository.PaymentRepository;
import com.pandatpay.service.PaymentService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PaymentServiceImpl implements PaymentService {

    private final PaymentRepository paymentRepository;

    @Override
    public List<PaymentResponse> getAllPayments() {
        return paymentRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    @Override
    public PaymentResponse getPaymentById(String id) {
        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() -> new PaymentNotFoundException(id));
        return mapToResponse(payment);
    }

    @Override
    public PaymentResponse initiatePayment(InitiatePaymentRequest request) {
        Payment payment = Payment.builder()
                .email(request.getEmail().trim().toLowerCase())
                .amount(request.getAmount())
                .currency(request.getCurrency().trim().toUpperCase())
                .description(request.getDescription())
                .status(PaymentStatus.PENDING)
                .createdAt(Instant.now())
                .updatedAt(Instant.now())
                .build();

        Payment savedPayment = paymentRepository.save(payment);
        return mapToResponse(savedPayment);
    }

    @Override
    public PaymentResponse processPayment(String id, boolean success) {
        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() -> new PaymentNotFoundException(id));

        if (payment.getStatus() != PaymentStatus.PENDING) {
            throw new InvalidPaymentOperationException(
                    "Cannot process payment in state: " + payment.getStatus() + ". Only PENDING payments can be processed."
            );
        }

        PaymentStatus newStatus = success ? PaymentStatus.SUCCESS : PaymentStatus.FAILED;
        payment.setStatus(newStatus);
        payment.setUpdatedAt(Instant.now());

        Payment updatedPayment = paymentRepository.save(payment);
        return mapToResponse(updatedPayment);
    }

    @Override
    public PaymentResponse refundPayment(String id) {
        Payment payment = paymentRepository.findById(id)
                .orElseThrow(() -> new PaymentNotFoundException(id));

        if (payment.getStatus() != PaymentStatus.SUCCESS) {
            throw new InvalidPaymentOperationException(
                    "Cannot refund payment with status: " + payment.getStatus() + ". Only SUCCESSFUL payments can be refunded."
            );
        }

        payment.setStatus(PaymentStatus.REFUNDED);
        payment.setUpdatedAt(Instant.now());

        Payment updatedPayment = paymentRepository.save(payment);
        return mapToResponse(updatedPayment);
    }

    private PaymentResponse mapToResponse(Payment payment) {
        return PaymentResponse.builder()
                .id(payment.getId())
                .email(payment.getEmail())
                .amount(payment.getAmount())
                .currency(payment.getCurrency())
                .description(payment.getDescription())
                .status(payment.getStatus())
                .createdAt(payment.getCreatedAt())
                .updatedAt(payment.getUpdatedAt())
                .build();
    }
}
