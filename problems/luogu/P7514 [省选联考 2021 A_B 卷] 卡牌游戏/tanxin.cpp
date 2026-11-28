#include <bits/stdc++.h>
using namespace std;
#define int long long
#define rep(i, a, b) for (int i = (a); i <= (b); i++)
#define pii pair<int, int>
#define fi first
#define se second
const int N = 1e6 + 5, inf = 0x3f3f3f3f;
pii x[N];
int L[N], Lmax[N], R[N], Rmin[N]; // turn left i's max min

signed main() {
    cin.tie(0);
    cout.tie(0);
    ios::sync_with_stdio(0);
    int n, m;
    cin >> n >> m;
    rep(i, 1, n) {
        int t;
        cin >> t;
        x[i].fi = t;
    }
    rep(i, 1, n) {
        int t;
        cin >> t;
        x[i].se = t;
    }
    sort(x + 1, x + 1 + n);
    for (int l = 1, turned = 0, mi = inf; l <= n && turned <= m; l++) {
        if (x[l].fi < x[l].se) {
            turned++;
            mi = min(mi, x[l].se);
        } else {
            mi = min(mi, x[l].fi);
        }
        L[turned] = min(mi, x[l + 1].fi);
    }
    fill(R, R + N, inf);
    for (int r = n, turned = 0, mx = 0; r >= 1 && turned <= m; r--) {
        if (x[r].fi > x[r].se) {
            turned++;
            mx = max(mx, x[r].se);
        } else {
            mx = max(mx, x[r].fi);
        }
        R[turned] = max(mx, x[r - 1].fi);
        // if turned cannot be fully used, it musn't be best. so 0 for l is ok.
        // gotcha! flipped may be less than l!!! Though, it passed subtask1.
    }
    L[0] = x[1].fi;
    R[0] = x[n].fi;
    int mi = inf;
    rep(l, 0, m) {
        const int r = m - l;
        int now = R[r] - L[l];
        mi = min(mi, now);
        clog << " | " << l << " " << r << " " << L[l] << " " << R[r] << " "
             << now << "\n";
    }
    cout << mi << '\n';
}
