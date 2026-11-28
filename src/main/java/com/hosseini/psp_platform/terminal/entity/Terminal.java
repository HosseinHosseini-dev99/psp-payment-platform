package com.hosseini.psp_platform.terminal.entity;

import com.hosseini.psp_platform.merchant.entity.Merchant;
import com.hosseini.psp_platform.terminal.enums.TerminalStatus;
import jakarta.persistence.*;

import java.time.LocalDateTime;

@Entity
@Table(name = "terminals", uniqueConstraints = {
        @UniqueConstraint(
                name = "uk_terminal_number",
                columnNames = "terminal_number"
        ),
        @UniqueConstraint(
                name = "uk_terminal_serial_number",
                columnNames = "serial_number"
        )
})
public class Terminal {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "terminal_number", nullable = false, length = 30)
    private String terminalNumber;

    @Column(name = "serial_number")
    private String serialNumber;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "merchant_id", nullable = false)
    private Merchant merchant;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private TerminalStatus status;
    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    public Terminal() {
    }

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();

        if (this.status == null) {
            this.status = TerminalStatus.PENDING;
        }
    }

    public Long getId() { return id; }

    public String getTerminalNumber() { return terminalNumber; }
    public void setTerminalNumber(String terminalNumber) {
        this.terminalNumber = terminalNumber;
    }

    public String getSerialNumber() { return serialNumber; }
    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public Merchant getMerchant() { return merchant; }
    public void setMerchant(Merchant merchant) { this.merchant = merchant; }

    public TerminalStatus getStatus() { return status; }
    public void setStatus(TerminalStatus status) { this.status = status; }

    public LocalDateTime getCreatedAt() { return createdAt; }
}
