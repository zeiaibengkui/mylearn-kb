#include <bits/stdc++.h>
using namespace std;

const double EPS = 1e-9;

struct Station {
    double distance;
    double price;
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    double s, capacity, distance_per_liter, p0;
    int n;
    if (!(cin >> s >> capacity >> distance_per_liter >> p0 >> n)) {
        return 0;
    }

    vector<Station> stations;
    stations.push_back({0.0, p0});
    for (int i = 0; i < n; ++i) {
        double distance, price;
        cin >> distance >> price;
        if (distance < s - EPS) {
            stations.push_back({distance, price});
        }
    }

    if (s <= EPS) {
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
        if (!merged.empty() && fabs(merged.back().distance - station.distance) <= EPS) {
            merged.back().price = min(merged.back().price, station.price);
        } else {
            merged.push_back(station);
        }
    }
    stations.swap(merged);

    const double max_distance = capacity * distance_per_liter;
    for (int i = 1; i < static_cast<int>(stations.size()); ++i) {
        if (stations[i].distance - stations[i - 1].distance > max_distance + EPS) {
            cout << "No Solution\n";
            return 0;
        }
    }
    if (s - stations.back().distance > max_distance + EPS) {
        cout << "No Solution\n";
        return 0;
    }

    // The destination's artificial low price makes the greedy buy only enough
    // fuel to reach it; no fuel is ever bought at the destination itself.
    stations.push_back({s, -1.0});
    const int destination = static_cast<int>(stations.size()) - 1;

    double fuel = 0.0;
    double answer = 0.0;
    int current = 0;

    while (current < destination) {
        int first_cheaper = -1;
        int cheapest_reachable = -1;

        for (int next = current + 1; next <= destination; ++next) {
            double travel = stations[next].distance - stations[current].distance;
            if (travel > max_distance + EPS) {
                break;
            }

            if (stations[next].price < stations[current].price - EPS) {
                first_cheaper = next;
                break;
            }
            if (cheapest_reachable == -1 ||
                stations[next].price < stations[cheapest_reachable].price - EPS) {
                cheapest_reachable = next;
            }
        }

        if (first_cheaper != -1) {
            double fuel_to_travel =
                (stations[first_cheaper].distance - stations[current].distance) /
                distance_per_liter;
            double needed = fuel_to_travel - fuel;
            if (needed > EPS) {
                answer += needed * stations[current].price;
                fuel += needed;
            }
            fuel -= fuel_to_travel;
            current = first_cheaper;
        } else {
            if (cheapest_reachable == -1) {
                cout << "No Solution\n";
                return 0;
            }

            double refuel = capacity - fuel;
            answer += refuel * stations[current].price;
            fuel = capacity;
            fuel -= (stations[cheapest_reachable].distance - stations[current].distance) /
                    distance_per_liter;
            current = cheapest_reachable;
        }
    }

    printf("%.2f\n", answer + EPS);
    return 0;
}
