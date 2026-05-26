package com.trishield.dataviz;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

/**
 * DataViz Studio — Trishield Analytics & Security
 * Author: Ayabonga | Trishield Analytics
 *
 * Holds a named dataset of DataPoints for a chart series.
 */
public class ChartDataset {
    private String name;
    private List<DataPoint> points;

    public ChartDataset(String name) {
        this.name = name;
        this.points = new ArrayList<>();
    }

    public void addPoint(String label, double value) {
        points.add(new DataPoint(label, value));
    }

    public String getName() { return name; }
    public List<DataPoint> getPoints() { return Collections.unmodifiableList(points); }

    /** Returns the sum of all values in this dataset. */
    public double total() {
        return points.stream().mapToDouble(DataPoint::getValue).sum();
    }

    /** Returns the maximum value in this dataset. */
    public double max() {
        return points.stream().mapToDouble(DataPoint::getValue).max().orElse(0);
    }

    /** Returns the average value in this dataset. */
    public double average() {
        return points.isEmpty() ? 0 : total() / points.size();
    }

    @Override
    public String toString() {
        return "ChartDataset{name='" + name + "', points=" + points.size() + ", total=" + total() + "}";
    }
}
