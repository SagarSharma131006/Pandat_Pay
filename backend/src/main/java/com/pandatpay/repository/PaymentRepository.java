package com.pandatpay.repository;

import com.pandatpay.model.Payment;
import com.pandatpay.model.PaymentStatus;
import org.springframework.data.mongodb.repository.MongoRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PaymentRepository extends MongoRepository<Payment, String> {

    List<Payment> findAllByOrderByCreatedAtDesc();

    List<Payment> findByStatus(PaymentStatus status);

    List<Payment> findByEmailIgnoreCase(String email);
}
