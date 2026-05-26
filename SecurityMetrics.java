package com.trishield.dataviz;

import java.util.LinkedHashMap;
import java.util.Map;

/**
 * DataViz Studio — Trishield Analytics & Security
 * Author: Ayabonga | Trishield Analytics
 *
 * Holds the security/threat metrics displayed on the Security tab.
 */
public class SecurityMetrics {

    private final int openIncidents;
    private final int criticalIncidents;
    private final int scansThisMonth;
    private final double avgResponseMinutes;
    private final Map<String, Integer> threatBreakdown;

    public SecurityMetrics() {
        this.openIncidents      = 3;
        this.criticalIncidents  = 2;
        this.scansThisMonth     = 84;
        this.avgResponseMinutes = 4.2;

        this.threatBreakdown = new LinkedHashMap<>();
        threatBreakdown.put("Phishing",    38);
        threatBreakdown.put("Malware",     27);
        threatBreakdown.put("Brute Force", 21);
        threatBreakdown.put("Other",       14);
    }

    public int getOpenIncidents()      { return openIncidents; }
    public int getCriticalIncidents()  { return criticalIncidents; }
    public int getScansThisMonth()     { return scansThisMonth; }
    public double getAvgResponse()     { return avgResponseMinutes; }
    public Map<String, Integer> getThreatBreakdown() { return threatBreakdown; }

    public void printSummary() {
        System.out.println("=== Trishield Analytics — Security Metrics ===");
        System.out.printf("  Open Incidents : %d (%d critical)%n", openIncidents, criticalIncidents);
        System.out.printf("  Scans (month)  : %d%n", scansThisMonth);
        System.out.printf("  Avg Response   : %.1f min%n", avgResponseMinutes);
        System.out.println("  Threat Breakdown:");
        threatBreakdown.forEach((k, v) -> System.out.printf("    %-14s %d%%%n", k, v));
    }

    public static void main(String[] args) {
        new SecurityMetrics().printSummary();
    }
}
