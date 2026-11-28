package com.hosseini.psp_platform.terminal.repository;

import com.hosseini.psp_platform.terminal.entity.Terminal;
import org.hibernate.dialect.LobMergeStrategy;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TerminalRepository extends JpaRepository<Terminal, Long> {
    boolean existsByTerminalNumber(String terminalNumber);
    boolean existsBySerialNumber(String serialNumber);
}
