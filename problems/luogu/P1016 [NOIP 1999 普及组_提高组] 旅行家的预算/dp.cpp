#include <bits/stdc++.h>
using namespace std;

const double EPS = 1e-10;

struct Station {
    double distance;
    double price;
};

struct Segment {
    double length;
    double slope;
};

// A continuous convex piecewise-linear function on [0, capacity].
// at_zero is f(0), and the segments cover (0, capacity].
struct ValueFunction {
    double at_zero;
    vector<Segment> segments;

    double valueAt(double x) const {
        double value = at_zero;
        for (const Segment &segment : segments) {
            if (x <= EPS) {
                break;
            }
            double used = min(x, segment.length);
            value += used * segment.slope;
            x -= segment.length;
        }
        return value;
    }
};

double capacity;

// Given V(q), the minimum extra cost from the next station, find
// V_i(q) after buying at this station and travelling need liters.
ValueFunction addStation(const ValueFunction &next, double need, double price) {
    const double carryLimit = capacity - need;

    // The next function has nondecreasing slopes. Its minimizer after adding
    // price*q is the first point whose slope is at least -price.
    double threshold = carryLimit;
    double position = 0.0;
    for (const Segment &segment : next.segments) {
        if (position >= carryLimit - EPS) {
            break;
        }
        if (segment.slope + price >= -EPS) {
            threshold = position;
            break;
        }
        position += min(segment.length, carryLimit - position);
    }

    const double flatLength = min(capacity, need + threshold);
    const double start =
        need * price + next.valueAt(threshold) + price * threshold;

    ValueFunction result{start, {}};
    double added = 0.0;

    auto addSegment = [&](double length, double slope) {
        if (length <= EPS) {
            return;
        }
        length = min(length, capacity - added);
        if (length <= EPS) {
            return;
        }
        result.segments.push_back({length, slope});
        added += length;
    };

    // Arriving with at most need + threshold liters, it is optimal to buy
    // here until the post-purchase fuel reaches need + threshold.
    addSegment(flatLength, -price);

    // Beyond that point, the value is next(q - need), shifted to the right.
    double remaining = carryLimit - threshold;
    double offset = threshold;
    for (const Segment &segment : next.segments) {
        if (remaining <= EPS) {
            break;
        }
        if (offset > segment.length + EPS) {
            offset -= segment.length;
            continue;
        }

        double available = segment.length - max(0.0, offset);
        double used = min(available, remaining);
        addSegment(used, segment.slope);
        remaining -= used;
        offset = 0.0;
    }

    // Only guard against accumulated floating-point rounding.
    addSegment(capacity - added, 0.0);
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    double total_distance, distance_per_liter, start_price;
    int n;
    if (!(cin >> total_distance >> capacity >> distance_per_liter >> start_price >> n)) {
        return 0;
    }

    vector<Station> stations;
    stations.push_back({0.0, start_price});
    for (int i = 0; i < n; ++i) {
        double distance, price;
        cin >> distance >> price;
        if (distance < total_distance - EPS) {
            stations.push_back({distance, price});
        }
    }

    if (total_distance <= EPS) {
        printf("0.00\n");
        return 0;
    }
    if (capacity <= EPS || distance_per_liter <= EPS) {
        cout << "No Solution\n";
        return 0;
    }

    sort(stations.begin(), stations.end(), [](const Station &a, const Station &b) {
        return a.distance < b.distance;
    });

    vector<Station> merged;
    for (const Station &station : stations) {
        if (!merged.empty() &&
            fabs(merged.back().distance - station.distance) <= EPS) {
            merged.back().price = min(merged.back().price, station.price);
        } else {
            merged.push_back(station);
        }
    }
    stations.swap(merged);

    vector<double> fuelToNext;
    for (int i = 0; i + 1 < static_cast<int>(stations.size()); ++i) {
        fuelToNext.push_back(
            (stations[i + 1].distance - stations[i].distance) / distance_per_liter);
    }
    fuelToNext.push_back(
        (total_distance - stations.back().distance) / distance_per_liter);

    for (double need : fuelToNext) {
        if (need > capacity + EPS) {
            cout << "No Solution\n";
            return 0;
        }
    }

    // At the destination, any remaining fuel has no further value.
    ValueFunction next{0.0, {{capacity, 0.0}}};

    // Process stations backwards. Arriving at station 0 with an empty tank
    // gives the required answer.
    for (int i = static_cast<int>(stations.size()) - 1; i >= 0; --i) {
        next = addStation(next, fuelToNext[i], stations[i].price);
    }

    printf("%.2f\n", next.valueAt(0.0) + EPS);
    return 0;
}
