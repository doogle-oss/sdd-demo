package org.doogleoss.reservation.reserve;

import java.util.Collections;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;
import java.util.concurrent.atomic.AtomicLong;

import jakarta.enterprise.context.ApplicationScoped;

@ApplicationScoped
public class ReservationsRepository {
    private final AtomicLong ids = new AtomicLong(0);
    private final List<Reservation> store = new CopyOnWriteArrayList<>();

    public List<Reservation> findAll() {
        return Collections.unmodifiableList(store);
    }

    public Reservation save(Reservation reservation) {
        reservation.id = ids.incrementAndGet();
        store.add(reservation);
        return reservation;
    }
}