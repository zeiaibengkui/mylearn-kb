#include <bits/stdc++.h>
using namespace std;
struct node {
    double d, p;
} a[10];
const double EPS = 1e-6;
double s, c, l, ans, nowg;
int n;
bool cmp(node x, node y) { return x.d == y.d ? x.p < y.p : x.d < y.d; }
signed main() {
    ios::sync_with_stdio(0);
    cin.tie(0);
    cin >> s >> c >> l >> a[0].p >> n, a[0].d = 0;
    if (s < 1e-6) {
        cout << "0.00";
        return 0;
    }
    for (int i = 1; i <= n; i++)
        cin >> a[i].d >> a[i].p;
    sort(a, a + n + 1, cmp);
    a[n + 1].d = s, a[n + 2].p = 1e9;
    int pos = 0;
    while (pos != n + 1) {
        int r = pos;
        while (r <= n && a[r + 1].d - a[pos].d <= c * l + EPS)
            r++;
        if (r == pos) {
            cout << "No Solution";
            return 0;
        }
        int mip = n + 2;
        for (int i = pos + 1; i <= r; i++) {
            if (a[i].p < a[pos].p) {
                mip = i;
                break;
            }
            if (a[i].p < a[mip].p)
                mip = i;
        }
        double nd = (a[mip].d - a[pos].d) / l;
        if (a[mip].p > a[pos].p + EPS)
            ans += (c - nowg) * a[pos].p, nowg = c;
        else if (nowg < nd + EPS)
            ans += (nd - nowg) * a[pos].p, nowg = nd;
        nowg -= nd, pos = mip;
    }
    printf("%.2f", ans);
}
