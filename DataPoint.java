package com.trishield.dataviz;

/**
 * DataViz Studio — Trishield Analytics & Security
 * Author: Ayabonga | Trishield Analytics
 *
 * Represents a single data point in a chart series.
 */
public class DataPoint {
    private String label;
    private double value;

    public DataPoint(String label, double value) {
        this.label = label;
        this.value = value;
    }

    public String getLabel() { return label; }
    public double getValue() { return value; }

    @Override
    public String toString() {
        return "DataPoint{label='" + label + "', value=" + value + "}";
    }
}
