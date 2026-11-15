#include <bits/stdc++.h>
using namespace std;

#define int long long
#define ll long long
const int N = 150;
int n, m, mod, frac[N];
#define rep(i, a, b) for (int i = (a); i <= (b); i++)

int c[N][N], p[N], P[N];
vector<int> cnt;
int fenjiezhiyinshu(int n) {
    for (int i = 2; i <= 1e6; i++) {
        if (n % i)
            continue;
        int c = 0;
        while (n / i * i == n) {
            n /= i;
            c++;
        }
        cnt.push_back(c);
    }
    int sum = 0;
    for (auto a : cnt)
        sum += a;
    return sum;
}

void preC(int n = N - 2) {
    c[0][0] = 1;
    rep(i, 1, n) {
        c[i][0] = c[i][i] = 1;
        rep(j, 1, n) {
            c[i][j] = c[i - 1][j] + c[i - 1][j - 1];
            c[i][j] %= mod;
        }
    }
}

ll C(ll n, ll m) { return c[n][m]; }

signed main() {
    cin >> n >> m >> mod;
    preC();
    int sumcnt = fenjiezhiyinshu(n);
    m = min(m, sumcnt);
    rep(i, 1, m) {
        int mul = 1;
        for (int c : cnt)
            (mul *= C(c + i - 1, i - 1)) %= mod;
        P[i] = mul;
    }
    int sum = 0;
    rep(i, 1, m) {
        rep(k, 1, i)(p[i] += ((i - k) % 2 ? -1 : 1) * C(i, k) * P[k]) %= mod;
        sum += p[i];
        sum %= mod;
    }
    if (sum < 0)
        sum += mod;
    if (n == 1)
        cout << 1 << '\n';
    else
        cout << sum << "\n";
}
