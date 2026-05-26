package com.trishield.dataviz;

import java.util.ArrayList;
import java.util.List;

/**
 * DataViz Studio — Trishield Analytics & Security
 * Author: Ayabonga | Trishield Analytics
 *
 * Builds and summarises the revenue dataset shown in the dashboard.
 * In a real deployment this would query a database or API.
 */
public class RevenueReport {

    private final List<ChartDataset> datasets = new ArrayList<>();

    public RevenueReport() {
        ChartDataset cyber = new ChartDataset("Cybersecurity");
        int[] cyberValues = {38, 42, 40, 45, 50, 52, 55, 62};
        String[] months = {"Sep","Oct","Nov","Dec","Jan","Feb","Mar","Apr"};
        for (int i = 0; i < months.length; i++) cyber.addPoint(months[i], cyberValues[i]);

        ChartDataset dataEng = new ChartDataset("Data Engineering");
        int[] dataValues = {22, 28, 30, 32, 30, 35, 38, 44};
        for (int i = 0; i < months.length; i++) dataEng.addPoint(months[i], dataValues[i]);

        ChartDataset aiEng = new ChartDataset("AI Engineering");
        int[] aiValues = {10, 12, 15, 18, 20, 22, 25, 28};
        for (int i = 0; i < months.length; i++) aiEng.addPoint(months[i], aiValues[i]);

        datasets.add(cyber);
        datasets.add(dataEng);
        datasets.add(aiEng);
    }

    public List<ChartDataset> getDatasets() { return datasets; }

    /** Returns the combined revenue across all service lines. */
    public double grandTotal() {
        return datasets.stream().mapToDouble(ChartDataset::total).sum();
    }

    /** Prints a summary to stdout (useful for CLI / server logs). */
    public void printSummary() {
        System.out.println("=== Trishield Analytics — Revenue Report ===");
        for (ChartDataset ds : datasets) {
            System.out.printf("  %-20s  Total: R%,.0fK  Avg: R%.1fK/mo  Peak: R%.0fK%n",
                ds.getName(), ds.total(), ds.average(), ds.max());
        }
        System.out.printf("%nGrand Total: R%,.0fK%n", grandTotal());
    }

    public static void main(String[] args) {
        new RevenueReport().printSummary();
    }
}
