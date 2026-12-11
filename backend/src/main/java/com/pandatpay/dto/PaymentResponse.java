package com.pandatpay.dto;

import com.pandatpay.model.PaymentStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.Instant;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class PaymentResponse {

    private String id;
    private String email;
    private BigDecimal amount;
    private String currency;
    private String description;
    private PaymentStatus status;
    private Instant createdAt;
    private Instant updatedAt;
}
