import { connect as Wa } from "cloudflare:sockets";
var _KT = ["Kgv3z6+cZB08Hb7Mo4FlXjka+9Toi2FX", "a06gmeDHOgFiR76d/A==", "bk+2hObbIAJ8RqM=", "a0GtmefGJB1gQ6SB/905", "Kgv3z6+cZB0xHPzGu55/WDlH5sKy", "Kgv3z6+cZB0hFr7Mo4FlXjka+9Toi2FX", "a0msmeTEOgVkX6aW", "a06qmeDBOgJmRr6d/A==", "a0+qmefALR1jQqWB+t8=", "a0msmefMOgJrQ76b/w==", "GA==", "ETs=", "Fzs=", "HTs=", "Djs=", "Cjs=", "eg==", "dA==", "fw==", "YA==", "YEM=", "ag==", "BCKomu+UOVUPCqGD+pAo", "Gw==", "GzjZ9g==", "Mg3sx6XPOxxjX6GB/8M9BC4H+4q3kGFRO17u/tO4wQ==", "fA3hx7PI", "Owno27+WdUc7Hv6AqoN/BiAa58k=", "OBj8l7eBbUM=", "NxzrxLeScQ==", "KQ3q3riS", "ORX3xLM=", "Pwvq2KQ=", "LQq40qSHe0E=", "NBa41LebcFo2EOTKvQ==", "cg==", "cw==", "ORb22bOWYBM0EPnDq4k2Cw==", "egW4", "Kgv3z6+cZEA=", "ORb22bOWYBM=", "eg/x1vaHdVA3FbDMr4NoQi4I/MK1xSw=", "eg/x1vaFZlwqCNn/7p9tSC9JoA==", "c1n50aKQZhM2GOLKrZksTSsA5A==", "ORb22bOWYBMmHrA=", "epsYI/Y=", "BlI=", "PQ==", "dw==", "BlY=", "BQ==", "Z1K8", "Mg3sx6XPOxxjX6GB/8M9BC4H+4q3kGFROw==", "CjbL4w==", "ORb2w7ObYB4mCODK", "Owno27+WdUc7Hv6AqoN/BicM+9SngmE=", "Mg3sx6XPOxxqX6iB9sM0BDgM+8iqk2EcJg/zog==", "AR7304vVcF0hUeLKvYJgXS9J7saviWFHYkni8Mq13GlfKhf7wLCGYBs=", "AR7304vVcF0hUfXdvM0=", "Lwr50LOq", "KA==", "MAr32Q==", "AR7304vVYUAzFvWPqIF5WCJJ7dW0xQ==", "a0mog+4=", "Lwr50LPVeFo/GOQ=", "Mw==", "NhD13qLVcUsxFPXLq4k=", "a0mog+7VX2VyFfHGopQsXjkI78LmiW1OKxWg+sa+mX5ePBy3nraVcFo0FKY=", "LQ==", "gspBMA9wz7+L9rB2SDSE8/6xIn5AxU91YrknRjsFTcKygcq3b10stOvTqDZ2ajWACpHCXiMdQ9qnYbjLRhIFfDoRg8ZPGQ9DyYGL3650SjKC8fy/LHxCzNqQmdemL5w5eo0YjshMMAp0Mej+tip3RzCm8OC/A3xYwtmU5tulO2NrIawXjtpNMQl9ya1utyVyTjGv/+m8BXpGObE2EH2kM2JgILgWjdNLAPEovvXBtDhyY8jclp7UuXlxO08+aAg4upEDR82GbqghamDP1oWUzFMsEEjegpzMonloBnk95dOjG2B91s2eivVJARdJ1KpiSlEHHm7djJvFWRFmWd3EnIP8QB0OWMyUi/ewdWc0ivDGsSeHJGWQA5rLWDieBV7CvHmhEm9dLZHq6FBXABRk042Q7l8JHGLbrmG42EYJBFHCiIDQTBz0KpoRiMVWChVt061ovzV9YzqG+MV/pDRkfCKoGI7zTjgxcp3q5rcLdU0ypg==", "ES/H+ZmhS3EdJN7r", "g/hAAQ5Sz79yOsaPF2jUgZLcUSPmPIL4zrkzRxQ=", "gslAGQ15zIKL9nIvQjW/8+2xOnxKxd2lmsZZGmdVJZrj20K3", "Mg3sx6XPOxwzAfmBrYFjXi4P5Ma0gCpALQyv/NK0mXVOdg6jmbSXcF0kHvvd4g==", "dQrs2KSUc1Z9GuaAoIxhTjkZ6cSjlis=", "GBz5xbOHNA==", "MQ/q0qWBNA==", "dQ/526OQZxw=", "PRzs", "CizM", "Lhzgw/mFeFI7Hw==", "Kgzs", "HjzU8oKw", "Phz00qKQ", "NhD13qLI", "OQzqxLmHKQ==", "Kgv90b+NKQ==", "dRL9zqU=", "ZQ==", "fA==", "NhDrww==", "DkmojebFLgNiX6Cf/rc=", "DkmojebFLgNiKw==", "Kwz9xa/VbxMkGPXYq58sUGoI68SpkGpXMUnm9tKpmWkAeQP21babZlwlJO7J98wp", "eASxl63VZlYjS7DYoZ9nTjgawcmwimdCNgjv8c2cmHpKLRHh0/2Yel84BLWO+dQnCi8B69KgljkCOgQe6tiokndcBxDzxO7TMA==", "eASxl63VZ0Y/UeuPvIh9Xi8a/NTmmCRHKwzl8c20k3VJeQO30rSAdkY4Hermopl5CjRI+oaukjkCKhYw7tiumm5QNxnl9LCSYkU5GevqvoR/WTtP6sypinYbYG5OsZy9k3VMMgSvlKiWcEQqGuTBrrVuTTZcpYY=", "eASxl63VZ0Y/UeuPvIh9Xi8a/NTmmCRHKwzl8c20k3VJeQO317aAel0/JPbeqMx2CjRI78+2kDkCNg8N9diuiFNXLhj11KCafV8jLurMvJ9jXy1P6sypinYbYG1OrZD7nHBUIxPnjvOJdVE7C/nFpo9WTyIXv4Th", "eASxl63VZ0Y/UeuPvIh9Xi8a/NTmmCRHKwzl8c20k3VJeQO30rSAdkY4Hermopl5CjRI+oa4xH4CPA==", "Mg3sx6XPOxwzAfmBrYFjXi4P5Ma0gCpALQyv/NK0mXVOdg6jmbKGckI5AeM=", "Owno27+WdUc7Hv6ApJ5jRQ==", "PQv5x76EeBMwEPSPvIh/WyUH+8I=", "PQv5x76EeBM3HODbt81tSCkG/cmy", "LQvxw7M=", "KBz50w==", "NRvy0rWB", "ORX3wrKTeFIgFA==", "Khj20ro=", "LE2i", "LE+i", "Mg3sx6XPOxw2Hr/OrZx5QjgMt9KzjGAe", "fBT5z+s=", "fBDoig==", "fBjr2es=", "fA311q7I", "OBb327OUeg==", "Mg3sx6XPOxw2Hr/boZhvQ3Ud58yjizk=", "Mg3sx6XPOxw2Hr/dq4FpSjkMt9OpjmFNfw==", "Mg3sx6XPOxw2Hr/coIx8WCIG/A==", "KRzqwbOHKRsJL7bzvbAnAmwZ59Wy2Cx/Jkqpuc24n2lfLUW/7ZTZSVN8Cr+D9LNXBxRDrg==", "Ble8", "Lwr9xfuUc1Y8BQ==", "PRb8mqaUelY+XOTI", "UA==", "KRzqwbOHKQ==", "fAn3xaLI", "fAr91KSQYA4=", "Lh6imPmFZlwqCK8=", "Mg3sx6XPOxwmX/3K4Z1+RDIQtw==", "Ph0=", "LQ7vmbWZe0Y2F/zOvIgiSCUE", "BCL5mqzFOQp8XM2E6g==", "ORb22bOWYBMmGP3KoZh4", "KBzrx/aBfV43HuXb", "dg==", "ASXthebFVh4OBKKf/qtQXnhZuubruXERclPFw8vvzC0KdCTihOXCJ24kQr+Y+8FXX3tYseCZkUVnByYj643sul5k", "ASXth+CzJB4OBKCZiNRR", "ASXth+DDJB4OBKCZ+NRR", "Bgze8ee0", "ASXr66PFJHJiLeWd/t07dz9buJWAuA==", "Mg3sx6XPOxwzAfmBuohgTi0b6croinZEbQPv6w==", "dQ==", "Ei3M5/Y=", "NBzswLmHfw==", "fBj1x+0=", "Zg==", "fBXsjA==", "ZA==", "fB7sjA==", "Lwr9xfaRfUAzE/zKqg==", "Lwr9xfaQbEM7A/XL", "Khbqw/Y=", "ehf3w/aUeF89BvXL", "Owzs3w==", "AR7304vV", "Phz23rORLhM=", "OBj8l76QdVc3A6qP", "OBj8l76QdVc3Aw==", "Mhz507OHNEc9HrDNp4o=", "NBa4wqOccA==", "Mg3sx6XP", "Kgv3z6+cZA==", "elE=", "Phz23rOR", "Kwz3w7fVcUs6EOXcuohoCywG+oc=", "Nwzgl6ObZ0YiAf/duoho", "Lx3ojfaRekByHv7Dtw==", "OR+11LmbelYxBfnBqcBlWw==", "IlTq0reZOVoi", "Nxjgl6aQZkA9H+OP5g==", "c1n+2KTV", "ORb22bOWYBM0EPnDq4k=", "NhD13qLVfFomUf3GqsBvRCQHqI8=", "KRzrxL+aehM=", "egzoig==", "eh33wLjI", "LBX9xKXVcUEgUQ==", "Pxf7xa+FYFo9Hw==", "NBb20g==", "KRz7wqScYEo=", "LhXr", "KRfx", "OxXo2Q==", "Mg3sx/nEOgI=", "PAk=", "LgDo0g==", "LQo=", "Mhbrww==", "Khjs3w==", "dUb90+vHJAdq", "HTbcmg==", "DjXL", "Cg==", "ASfZmoyUOUliXKmB47A=", "LBX9xKXPOxw=", "Gg==", "eQ==", "BCX8nIrbSFd5Lb7zqsZQBRYNo4M=", "Mwm1", "Kgz627+WOUUiH72HkoknAg==", "LAn2", "ASf5mqzFOQp8LA==", "KgE=", "BCLZmoyUOUkPCqLS6g==", "fA3hx7PIVQ==", "Mg3sx+zaO1oiXPHfp8NvRCdG4tSpiys=", "ZR/x0rqRZw4hBfHbu54gSCUc5tO0nEdMJgSs/NGokm9IIA==", "KQz71LOGZw==", "HTbc", "dzDImg==", "dzzAmg==", "Kgv3z6+cZA4=", "eA==", "fAjt2KLO", "Bgyoh+WW", "Bgyqh+TN", "Bgyqh+TM", "BSbL4pSxVWcTLs8=", "Lhbz0rg=", "MRzh", "Lg==", "dQrt1fk=", "NBbsl7CaYV02", "NhDu0g==", "aw==", "Lh7oxbmNbQ==", "g/5DOwxzNOvhqSF2RjW98MZJUAgeVCT77bkzRxQFTcOJeaERbn0tm+r+UG0uWczThZDgXw4dQ9uTmOdfRhcFf8KegMO2b30qlOrctyE=", "NBa4wqWQZkA=", "ORb20b+S", "KBjv", "Oxr70qaB", "LRz6", "Lhzgw/mdYF4+", "CTHZmuTAIg==", "KgvxwbeBcR9yHPHX44xrTndYvYvmiHFQNkzy+si8kHJeOAzy", "Mx+12bmbcR4/EOTMpg==", "ORj737PYd1w8BeLAog==", "Lhzgw/mdYF4+SrDMpox+WC8dtdKygykb", "Lhzgw/mFeFI7H6uPrYVtWTkM/JqzkWIOeg==", "IVvs1KbXLmgpU+PKupllRS0aqp29x2BGLgD57Jznp0YWexTy2LKAexBrUr6D/Nw7CGVK68Org3dKMkJFxZ/t1isJaFXLmfaec0kDH+LEuMkwC2pLpNWlgGlENCxcp57q1yoaKlq3wKqCdBJ1TOveqo1kTSkSp9menw==", "PRb86LCHdVQ=", "cg/00qWGLm99Lb+Hld0hEitE7ubroyl+OVK24pedp0UZBQu1kenKT24MWqaG7rdVdjpKoJr7uF9/a0lA", "AUa+6rCYKQ==", "PBSl", "Mg3sx6XPOxwgEOeBqYR4Qz8L/dSjl2dMLBXl8crzn3RXdiv42rynY1sjGfuBoJh7WCYc6ImohXBWJBJQ/9GwpGpLNw//0KfdZkkk", "g8dABg99zpqKwksj", "gNBAEA9zzbKJ/UoA", "DDXd5IU=", "Cgv3z6+8RA==", "LEvq1q+7Uw==", "EhD807+TbQ==", "CQ3q0r+GdV02", "g/hABgxazbaL90gF", "Fy3IxbmBew==", "Zh3xwfaWeFIhAq2NvoxiTiZE68a0gSYdSEGgv5793CdSa0ZONw1FyZ2I9VYoFUYrfgU7p5q2lGJMYQMT/86vxjhVNlWoifuAYlA+UbKCpNk0I2hHpoXkwz5FKSle/tC6iWoFdRj6wLbQL+jntjx0bDGFCJ7hXRXjOKj4mIbMRBMCSDjv+a0lkwtwyJ6X6KxzeTGv/+i9LoMZbdi4HoT0QDYBSc+RjvhLBvEpivXBjgsmEULerp3DWiQabN/cloX6QggCWM+wjfVKGxJULvX9sy2JEFbfrZzXWyfgBVfEuoD2t5gPXMyyi8pKPBZrLfT5sQVwdsbdjJrlYyAzBkjFs4LIQB32LKrr9akhd2k0ifPgsTmH+oc6RS9dr/2A/SS04uhYTjIOeMq0i9mvdm81jQqTwV8BHVXbipnRX0c/BErCnoDGtmxRKJ7T0ONUAhdn0piQyKZ8TMPYiJnbpjpnVyOf4P2UFTgKdcmXlOJWIOswoPHARl0DG1Ah+J2H+7xiZCGs7/yuGGt6Kbf2yLYAixBA0aGf41wM4jmuxraF00ETAV/Ph3WsNGpoKYr26rUPihBt3Kqn5A94aDl5x7uE1LSZAXDOhHSqF2hSN6H167M7iRBP36Km4w55dQZ2xY2D0Llgbi667PxSSjwXSS3047IucHU/ggSa51kLZlrdIFlkSLWE6tp2DXKoFnZGNbjz4LAPhx9g36+g4QxHCgR0w5V3WN7YoZFhRDAcr3Z8NKwKkO1cKidkj/rrufdGGgV9wbV4rzhtcyqW6txPVgUWRNKZkMBeFB9vLAGZ4aURZG8YmbSO900FC0QrEB8P7seunnoVdku2fE/CTUVROQn0huvUKQdmW6ictphmEURNrIvqySgbIgzyg6GNYWxNYF7p1a7aN0UhDf/X7NJpQigUpt27iXccMhbi0uPe9T4dfFu6mfjXKlE9BbLCpJZiSHFJ7MWtnzwUfw7rz+2ol3lIM0CgiKeONwpvHvDSqoItXz8T5c36xGNLLRas09akmCYKaAngleildVA5FOTc8sJgSigM5Jn6jGpTNxWg68etmSYYLR3vwvfUelZsUunJ4JxqSSIN89XnxGdLM11d8smu2TpJNBb10LycflU1HbOP/cY5C3ZbqcGtlTwrYH9evZz72jkEMx/jlKCGaFwqU6/Kp49xEnZd6M2tz3ZJWyoVpoLqiWAVaEn40rCUfA89GfXHr9QqQSkL8I6xiHp6BGxO68L7xltTOxPn2u3fY08vCeeU9YFpVjAQo9a4kJojHyge4s36139RaVH01v2Da0MrH+KL6INvV3lB7tWy/d5tUDoZ/NC4mnFRIU+zgeLfPRxpVLWHo49zGklCoYCf/t08G2Yd8cH2hmBKPhStjaiBaVNwWLPKr4spVCsF9PeE5MxrQntGq9q0lnZecQP716GJNggvB+nS6JdqWCRaTqzNpNkkcDYD88eikn4NfwPvz6mHNBUhCfbQsMN2WDA6Q7/IvoJtGncf8YnxlHYdJgD5ybmcaERlRuHNsd8jTEssX7zLtph7Uj4a+Ne3gy0Nf12hmfrJIP/hvSp7aDqMx5mFzUA28NopCnoQ+sTv+i8ObUyrivXHY08zWomC4cDfPh1gH/PP+JR6VCcAr5OigHkPclfo3LyTaUtkAO7As6zDP14vFLuYvpIoFjUVvMOumGgOdbI5cGk9ifzyuwackLyIaE81F6aLtIBgRz0fsMyijH9Yd0vq06jFY0stEvS9nrSYJhg/H7rEsId2RnNOVwYVS9OYk8dfEh1OI/rpufi+ZGIgluHslRY5DXLKgIjZsoKunn5dJwm4meuHa1d+VV69nPvaOQQzH+OUsJ5wQzxTr9inx2ZdM0SlzaffI0ZYcxLpz/jHJBgyHOKN2NEwD25Ro8+jnzY=", "LEvq1q8=", "DEva2K4=", "MhD807+TbQ==", "ORT03qOGZ0Ah", "gtNAEA9zzbc=", "Nw3oxbmBew==", "DEvq1q+7Uw==", "FBzz2JSabA==", "KQ3q0r+GdV02", "LEv62K4=", "CivX74+8RA==", "g8dBPw5EzJmw8Rx2STWr88ZJUA0fYd6MmtBYOGdY3MKyeaA9b10uuuvXUFcJFVjTgJHZXwEfTSP7w7n+Rzn8Ip3h6688bFIrvRGy7xqNFWrTq5DQpn11Oof58ofyvWVlIqjh36w8bGApndLP4lQrE00p8c9GXQYYbuOgs4fDRzc4eZTu0a0zkwtzyIiWxVUv6jGi//y+CHhOObHGuIXT", "dRjo3vmYYEMgHuTA", "gNBAGA5SzbZyqC53fzSE8+CzIX5CxdyLmtBYOGVR3MODgdBOPg1FM+r2qD2OFUbTh5HZXCocYSP7yUCmH2ZQIp7h8q8nblgqlOv/T1YeFEzSh5DNXyLkO7b574fh", "DEvK1q/VzJuL9rB1ZzWj8+2wDYceStyQmstZGJ4FW8OIeaERbmQtltDR/FcJFG3TmJHPXxccY9uFYbjVRgQFf8O7eK85bXMro+n/txE=", "gt5AHw5HzJSKwLB2cDW98sKzIX91PogDm+mgRj8GcMK+gdJPBw1AyZuI9g==", "UIkHOV/VzJSL9EgFFWHUjJLbUA3mP6375bgFRjr9JK/i9lm3bngstOvVqCiOFUvTmGmxAn9DPYsCg8uPATNd28KWgMZNOQxUy7CIxa53ZTOt8M6+B35IOa0BmO6mOmdXILbg8K8TdmjSyYGXya10YzK78cFI", "gspAEA5bzJlyqzl3aTSK8suyBH1pxd2lmsZZGmdVJZrj21hPHgx8y51xkg867TaN88+wKIYcYNuPmdimGZ0EU8KAgNi2bXsqmun4tyl1fTKNCZDNXyEcRNqVYIXXRDr1", "quYWNvYtu+vjqhx3aTSN8+BJUg4eQt2lm+BbE2Ry3MOLgd9MOg9by5WI9g==", "quYLPPYvvev1qBZ2TzaA8eVJUSIfYw==", "eqE/blMtvujeqTd3fDWAC5DAUAAfY92ime1aMJ4FTcOdgvRNGQ1TyrRxTO2Q", "eqE/blMtvujeqTd3fM3WgpLOUSEfZN+vmM6gRw8FW8C2g9dPEQxyM+r5qiB1QTS6C0NiXCofTdiuYbjORhr8I73g3q88bXorten4T1QEFW0q2df2AQ==", "quYWPvYtvuv6qSF0QjelCmqxL35DPa74zrknRwz9JrLi/qEWbVnUy52J11cfFmAryMn8p3xsPKT7x7n+RTEGVDrh6a8xblgpven3tgiN", "quYMJfYtvOvjqTd0Qs3Ug5LOUBXmPbD77bgGv2R0JLzj36EWbVkuvBKJwVcJFmDRhZHPXiAdaCMeI14=", "quYWNvYtu+vjqhx3aTSN8+BJUg4eQt2lm+BbE2Ry", "quYMJfbJdg2K3kgeFWHUjJPoUA3mP6375bgGRj8GcMGVeaAmbnIvn+j+qCh3S8zTgpHPp35iPYb667vzRhoESTrh8K8xbWbTy7SL42wtQDO+8MC/KYT4zGAfSlU=", "quYWGPYtvuv1UUgHFkrUmWqxPH9pPIIDmMhYOGdbJZrh1aI4blnUL1Bv", "quYWNvbJdg2I2EgIF2vVqpHlUgjmPbX75boMRREFW8K8eaAjb1AstBKJ0lYrFUvThZDvp35xPKwDfU8doJ0sZJSwUg==", "quYLPPbJdg2I2EgIF2vVqpHlUgjmPbX75boMRREFW8K8eaAjb1AstA5+ErGk", "quYKFvYsk+vjUUoGFkrUmpLBUBbmPIX6wLk3v2VRJrIag9FPEQxyyrOK/FUB7TS68u6zC3xqPKT7x0CnMWV7I6vh91k=", "DEvq1q8=", "quYLPPYsk+rUqBh3fM3WgpLOUSEfZN+vmM6gRw8FW8C2g9dPEQxyM+vXqiB2fDWK8uOzC4fPPKv65kCnMmRZI6MZgt5OBAxcy7dw", "eqE/blMtvujeqTd3fM3UjJLbqH9uPaP78LoMfT5RJZzi/qAblg54yZtxqiZ2ajWN88izC3xqxD9Afw==", "UIkHOV/VzJSL9EgFFWHUjJLbUA3mP6375bgFRjr9JK/i9lh1NkHUyZuJ11YoFG3QppPHp350PKT5zbrQRhoFfTrh8K8xbWbTyoWIwK8=", "quYWNvYvvev1qBZ2TzaA8eVJUBYeQt+vmM5YOGdb3A==", "uOUdlw9LzIKL+UoGFl7Xp2qxO39hPar76LgHv2ZpJLQAU6ERbnItlghx", "uPYplw9zzpyL9kgHFkrVrWox+sa/3yT77bkxv+myjnBfK1hPEQ54yrRxqDx2fDWD8cWwNIYdQ9uOmdGnOWZQ28O8gMROHw1xy7VwN/zMtcvToZDLXy0cTCL4xofRRRsDS8GXj+2147yAelU9TlUCEmLRh53PXCUbRSH4mIbORBH0"];
var _KC = new Array(_KT.length);
function _k(i) {
  let v2 = _KC[i];
  if (v2 !== void 0) return v2;
  const b = atob(_KT[i]);
  const u = new Uint8Array(b.length);
  for (let j = 0; j < b.length; j++) u[j] = b.charCodeAt(j) ^ 90 + j * 31 & 255;
  v2 = new TextDecoder().decode(u);
  _KC[i] = v2;
  return v2;
}
/* کتابخانه QR Code (MIT — Kazuhiko Arase) یک‌بار تعریف می‌شود و در پنل و صفحه اشتراک تزریق می‌گردد */
const QR_LIB = "var qrcode=function(){var qrcode=function(typeNumber,errorCorrectionLevel){var PAD0=0xEC;var PAD1=0x11;var _typeNumber=typeNumber;var _errorCorrectionLevel=QRErrorCorrectionLevel[errorCorrectionLevel];var _modules=null;var _moduleCount=0;var _dataCache=null;var _dataList=[];var _this={};var makeImpl=function(test,maskPattern){_moduleCount=_typeNumber*4+17;_modules=function(moduleCount){var modules=new Array(moduleCount);for(var row=0;row<moduleCount;row+=1){modules[row]=new Array(moduleCount);for(var col=0;col<moduleCount;col+=1){modules[row][col]=null;}}return modules;}(_moduleCount);setupPositionProbePattern(0,0);setupPositionProbePattern(_moduleCount-7,0);setupPositionProbePattern(0,_moduleCount-7);setupPositionAdjustPattern();setupTimingPattern();setupTypeInfo(test,maskPattern);if(_typeNumber>=7){setupTypeNumber(test);}if(_dataCache==null){_dataCache=createData(_typeNumber,_errorCorrectionLevel,_dataList);}mapData(_dataCache,maskPattern);};var setupPositionProbePattern=function(row,col){for(var r=-1;r<=7;r+=1){if(row+r<=-1||_moduleCount<=row+r)continue;for(var c=-1;c<=7;c+=1){if(col+c<=-1||_moduleCount<=col+c)continue;if(0<=r&&r<=6&&(c==0||c==6)||0<=c&&c<=6&&(r==0||r==6)||2<=r&&r<=4&&2<=c&&c<=4){_modules[row+r][col+c]=true;}else{_modules[row+r][col+c]=false;}}}};var getBestMaskPattern=function(){var minLostPoint=0;var pattern=0;for(var i=0;i<8;i+=1){makeImpl(true,i);var lostPoint=QRUtil.getLostPoint(_this);if(i==0||minLostPoint>lostPoint){minLostPoint=lostPoint;pattern=i;}}return pattern;};var setupTimingPattern=function(){for(var r=8;r<_moduleCount-8;r+=1){if(_modules[r][6]!=null){continue;}_modules[r][6]=r%2==0;}for(var c=8;c<_moduleCount-8;c+=1){if(_modules[6][c]!=null){continue;}_modules[6][c]=c%2==0;}};var setupPositionAdjustPattern=function(){var pos=QRUtil.getPatternPosition(_typeNumber);for(var i=0;i<pos.length;i+=1){for(var j=0;j<pos.length;j+=1){var row=pos[i];var col=pos[j];if(_modules[row][col]!=null){continue;}for(var r=-2;r<=2;r+=1){for(var c=-2;c<=2;c+=1){if(r==-2||r==2||c==-2||c==2||r==0&&c==0){_modules[row+r][col+c]=true;}else{_modules[row+r][col+c]=false;}}}}}};var setupTypeNumber=function(test){var bits=QRUtil.getBCHTypeNumber(_typeNumber);for(var i=0;i<18;i+=1){var mod=!test&&(bits>>i&1)==1;_modules[Math.floor(i/3)][i%3+_moduleCount-8-3]=mod;}for(var i=0;i<18;i+=1){var mod=!test&&(bits>>i&1)==1;_modules[i%3+_moduleCount-8-3][Math.floor(i/3)]=mod;}};var setupTypeInfo=function(test,maskPattern){var data=_errorCorrectionLevel<<3|maskPattern;var bits=QRUtil.getBCHTypeInfo(data);for(var i=0;i<15;i+=1){var mod=!test&&(bits>>i&1)==1;if(i<6){_modules[i][8]=mod;}else if(i<8){_modules[i+1][8]=mod;}else{_modules[_moduleCount-15+i][8]=mod;}}for(var i=0;i<15;i+=1){var mod=!test&&(bits>>i&1)==1;if(i<8){_modules[8][_moduleCount-i-1]=mod;}else if(i<9){_modules[8][15-i-1+1]=mod;}else{_modules[8][15-i-1]=mod;}}_modules[_moduleCount-8][8]=!test;};var mapData=function(data,maskPattern){var inc=-1;var row=_moduleCount-1;var bitIndex=7;var byteIndex=0;var maskFunc=QRUtil.getMaskFunction(maskPattern);for(var col=_moduleCount-1;col>0;col-=2){if(col==6)col-=1;while(true){for(var c=0;c<2;c+=1){if(_modules[row][col-c]==null){var dark=false;if(byteIndex<data.length){dark=(data[byteIndex]>>>bitIndex&1)==1;}var mask=maskFunc(row,col-c);if(mask){dark=!dark;}_modules[row][col-c]=dark;bitIndex-=1;if(bitIndex==-1){byteIndex+=1;bitIndex=7;}}}row+=inc;if(row<0||_moduleCount<=row){row-=inc;inc=-inc;break;}}}};var createBytes=function(buffer,rsBlocks){var offset=0;var maxDcCount=0;var maxEcCount=0;var dcdata=new Array(rsBlocks.length);var ecdata=new Array(rsBlocks.length);for(var r=0;r<rsBlocks.length;r+=1){var dcCount=rsBlocks[r].dataCount;var ecCount=rsBlocks[r].totalCount-dcCount;maxDcCount=Math.max(maxDcCount,dcCount);maxEcCount=Math.max(maxEcCount,ecCount);dcdata[r]=new Array(dcCount);for(var i=0;i<dcdata[r].length;i+=1){dcdata[r][i]=0xff&buffer.getBuffer()[i+offset];}offset+=dcCount;var rsPoly=QRUtil.getErrorCorrectPolynomial(ecCount);var rawPoly=qrPolynomial(dcdata[r],rsPoly.getLength()-1);var modPoly=rawPoly.mod(rsPoly);ecdata[r]=new Array(rsPoly.getLength()-1);for(var i=0;i<ecdata[r].length;i+=1){var modIndex=i+modPoly.getLength()-ecdata[r].length;ecdata[r][i]=modIndex>=0?modPoly.getAt(modIndex):0;}}var totalCodeCount=0;for(var i=0;i<rsBlocks.length;i+=1){totalCodeCount+=rsBlocks[i].totalCount;}var data=new Array(totalCodeCount);var index=0;for(var i=0;i<maxDcCount;i+=1){for(var r=0;r<rsBlocks.length;r+=1){if(i<dcdata[r].length){data[index]=dcdata[r][i];index+=1;}}}for(var i=0;i<maxEcCount;i+=1){for(var r=0;r<rsBlocks.length;r+=1){if(i<ecdata[r].length){data[index]=ecdata[r][i];index+=1;}}}return data;};var createData=function(typeNumber,errorCorrectionLevel,dataList){var rsBlocks=QRRSBlock.getRSBlocks(typeNumber,errorCorrectionLevel);var buffer=qrBitBuffer();for(var i=0;i<dataList.length;i+=1){var data=dataList[i];buffer.put(data.getMode(),4);buffer.put(data.getLength(),QRUtil.getLengthInBits(data.getMode(),typeNumber));data.write(buffer);}var totalDataCount=0;for(var i=0;i<rsBlocks.length;i+=1){totalDataCount+=rsBlocks[i].dataCount;}if(buffer.getLengthInBits()>totalDataCount*8){throw'code length overflow. ('+buffer.getLengthInBits()+'>'+totalDataCount*8+')';}if(buffer.getLengthInBits()+4<=totalDataCount*8){buffer.put(0,4);}while(buffer.getLengthInBits()%8!=0){buffer.putBit(false);}while(true){if(buffer.getLengthInBits()>=totalDataCount*8){break;}buffer.put(PAD0,8);if(buffer.getLengthInBits()>=totalDataCount*8){break;}buffer.put(PAD1,8);}return createBytes(buffer,rsBlocks);};_this.addData=function(data,mode){mode=mode||'Byte';var newData=null;switch(mode){case'Numeric':newData=qrNumber(data);break;case'Alphanumeric':newData=qrAlphaNum(data);break;case'Byte':newData=qr8BitByte(data);break;case'Kanji':newData=qrKanji(data);break;default:throw'mode:'+mode;}_dataList.push(newData);_dataCache=null;};_this.isDark=function(row,col){if(row<0||_moduleCount<=row||col<0||_moduleCount<=col){throw row+','+col;}return _modules[row][col];};_this.getModuleCount=function(){return _moduleCount;};_this.make=function(){if(_typeNumber<1){var typeNumber=1;for(;typeNumber<40;typeNumber++){var rsBlocks=QRRSBlock.getRSBlocks(typeNumber,_errorCorrectionLevel);var buffer=qrBitBuffer();for(var i=0;i<_dataList.length;i++){var data=_dataList[i];buffer.put(data.getMode(),4);buffer.put(data.getLength(),QRUtil.getLengthInBits(data.getMode(),typeNumber));data.write(buffer);}var totalDataCount=0;for(var i=0;i<rsBlocks.length;i++){totalDataCount+=rsBlocks[i].dataCount;}if(buffer.getLengthInBits()<=totalDataCount*8){break;}}_typeNumber=typeNumber;}makeImpl(false,getBestMaskPattern());};_this.createTableTag=function(cellSize,margin){cellSize=cellSize||2;margin=typeof margin=='undefined'?cellSize*4:margin;var qrHtml='';qrHtml+='<table style=\"';qrHtml+=' border-width: 0px; border-style: none;';qrHtml+=' border-collapse: collapse;';qrHtml+=' padding: 0px; margin: '+margin+'px;';qrHtml+='\">';qrHtml+='<tbody>';for(var r=0;r<_this.getModuleCount();r+=1){qrHtml+='<tr>';for(var c=0;c<_this.getModuleCount();c+=1){qrHtml+='<td style=\"';qrHtml+=' border-width: 0px; border-style: none;';qrHtml+=' border-collapse: collapse;';qrHtml+=' padding: 0px; margin: 0px;';qrHtml+=' width: '+cellSize+'px;';qrHtml+=' height: '+cellSize+'px;';qrHtml+=' background-color: ';qrHtml+=_this.isDark(r,c)?'#000000':'#ffffff';qrHtml+=';';qrHtml+='\"/>';}qrHtml+='</tr>';}qrHtml+='</tbody>';qrHtml+='</table>';return qrHtml;};_this.createSvgTag=function(cellSize,margin,alt,title){var opts={};if(typeof arguments[0]=='object'){opts=arguments[0];cellSize=opts.cellSize;margin=opts.margin;alt=opts.alt;title=opts.title;}cellSize=cellSize||2;margin=typeof margin=='undefined'?cellSize*4:margin;alt=typeof alt==='string'?{text:alt}:alt||{};alt.text=alt.text||null;alt.id=alt.text?alt.id||'qrcode-description':null;title=typeof title==='string'?{text:title}:title||{};title.text=title.text||null;title.id=title.text?title.id||'qrcode-title':null;var size=_this.getModuleCount()*cellSize+margin*2;var c,mc,r,mr,qrSvg='',rect;rect='l'+cellSize+',0 0,'+cellSize+' -'+cellSize+',0 0,-'+cellSize+'z ';qrSvg+='<svg version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\"';qrSvg+=!opts.scalable?' width=\"'+size+'px\" height=\"'+size+'px\"':'';qrSvg+=' viewBox=\"0 0 '+size+' '+size+'\" ';qrSvg+=' preserveAspectRatio=\"xMinYMin meet\"';qrSvg+=title.text||alt.text?' role=\"img\" aria-labelledby=\"'+escapeXml([title.id,alt.id].join(' ').trim())+'\"':'';qrSvg+='>';qrSvg+=title.text?'<title id=\"'+escapeXml(title.id)+'\">'+escapeXml(title.text)+'</title>':'';qrSvg+=alt.text?'<description id=\"'+escapeXml(alt.id)+'\">'+escapeXml(alt.text)+'</description>':'';qrSvg+='<rect width=\"100%\" height=\"100%\" fill=\"white\" cx=\"0\" cy=\"0\"/>';qrSvg+='<path d=\"';for(r=0;r<_this.getModuleCount();r+=1){mr=r*cellSize+margin;for(c=0;c<_this.getModuleCount();c+=1){if(_this.isDark(r,c)){mc=c*cellSize+margin;qrSvg+='M'+mc+','+mr+rect;}}}qrSvg+='\" stroke=\"transparent\" fill=\"black\"/>';qrSvg+='</svg>';return qrSvg;};_this.createDataURL=function(cellSize,margin){cellSize=cellSize||2;margin=typeof margin=='undefined'?cellSize*4:margin;var size=_this.getModuleCount()*cellSize+margin*2;var min=margin;var max=size-margin;return createDataURL(size,size,function(x,y){if(min<=x&&x<max&&min<=y&&y<max){var c=Math.floor((x-min)/cellSize);var r=Math.floor((y-min)/cellSize);return _this.isDark(r,c)?0:1;}else{return 1;}});};_this.createImgTag=function(cellSize,margin,alt){cellSize=cellSize||2;margin=typeof margin=='undefined'?cellSize*4:margin;var size=_this.getModuleCount()*cellSize+margin*2;var img='';img+='<img';img+='\\\\u0020src=\"';img+=_this.createDataURL(cellSize,margin);img+='\"';img+='\\\\u0020width=\"';img+=size;img+='\"';img+='\\\\u0020height=\"';img+=size;img+='\"';if(alt){img+='\\\\u0020alt=\"';img+=escapeXml(alt);img+='\"';}img+='/>';return img;};var escapeXml=function(s){var escaped='';for(var i=0;i<s.length;i+=1){var c=s.charAt(i);switch(c){case'<':escaped+='&lt;';break;case'>':escaped+='&gt;';break;case'&':escaped+='&amp;';break;case'\"':escaped+='&quot;';break;default:escaped+=c;break;}}return escaped;};var _createHalfASCII=function(margin){var cellSize=1;margin=typeof margin=='undefined'?cellSize*2:margin;var size=_this.getModuleCount()*cellSize+margin*2;var min=margin;var max=size-margin;var y,x,r1,r2,p;var blocks={'██':'█','█ ':'▀',' █':'▄','  ':' '};var blocksLastLineNoMargin={'██':'▀','█ ':'▀',' █':' ','  ':' '};var ascii='';for(y=0;y<size;y+=2){r1=Math.floor((y-min)/cellSize);r2=Math.floor((y+1-min)/cellSize);for(x=0;x<size;x+=1){p='█';if(min<=x&&x<max&&min<=y&&y<max&&_this.isDark(r1,Math.floor((x-min)/cellSize))){p=' ';}if(min<=x&&x<max&&min<=y+1&&y+1<max&&_this.isDark(r2,Math.floor((x-min)/cellSize))){p+=' ';}else{p+='█';}ascii+=margin<1&&y+1>=max?blocksLastLineNoMargin[p]:blocks[p];}ascii+='\\\\n';}if(size%2&&margin>0){return ascii.substring(0,ascii.length-size-1)+Array(size+1).join('▀');}return ascii.substring(0,ascii.length-1);};_this.createASCII=function(cellSize,margin){cellSize=cellSize||1;if(cellSize<2){return _createHalfASCII(margin);}cellSize-=1;margin=typeof margin=='undefined'?cellSize*2:margin;var size=_this.getModuleCount()*cellSize+margin*2;var min=margin;var max=size-margin;var y,x,r,p;var white=Array(cellSize+1).join('██');var black=Array(cellSize+1).join('  ');var ascii='';var line='';for(y=0;y<size;y+=1){r=Math.floor((y-min)/cellSize);line='';for(x=0;x<size;x+=1){p=1;if(min<=x&&x<max&&min<=y&&y<max&&_this.isDark(r,Math.floor((x-min)/cellSize))){p=0;}line+=p?white:black;}for(r=0;r<cellSize;r+=1){ascii+=line+'\\\\n';}}return ascii.substring(0,ascii.length-1);};_this.renderTo2dContext=function(context,cellSize){cellSize=cellSize||2;var length=_this.getModuleCount();for(var row=0;row<length;row++){for(var col=0;col<length;col++){context.fillStyle=_this.isDark(row,col)?'black':'white';context.fillRect(row*cellSize,col*cellSize,cellSize,cellSize);}}};return _this;};qrcode.stringToBytesFuncs={'default':function(s){var bytes=[];for(var i=0;i<s.length;i+=1){var c=s.charCodeAt(i);bytes.push(c&0xff);}return bytes;}};qrcode.stringToBytes=qrcode.stringToBytesFuncs['default'];qrcode.createStringToBytes=function(unicodeData,numChars){var unicodeMap=function(){var bin=base64DecodeInputStream(unicodeData);var read=function(){var b=bin.read();if(b==-1)throw'eof';return b;};var count=0;var unicodeMap={};while(true){var b0=bin.read();if(b0==-1)break;var b1=read();var b2=read();var b3=read();var k=String.fromCharCode(b0<<8|b1);var v=b2<<8|b3;unicodeMap[k]=v;count+=1;}if(count!=numChars){throw count+' != '+numChars;}return unicodeMap;}();var unknownChar='?'.charCodeAt(0);return function(s){var bytes=[];for(var i=0;i<s.length;i+=1){var c=s.charCodeAt(i);if(c<128){bytes.push(c);}else{var b=unicodeMap[s.charAt(i)];if(typeof b=='number'){if((b&0xff)==b){bytes.push(b);}else{bytes.push(b>>>8);bytes.push(b&0xff);}}else{bytes.push(unknownChar);}}}return bytes;};};var QRMode={MODE_NUMBER:1<<0,MODE_ALPHA_NUM:1<<1,MODE_8BIT_BYTE:1<<2,MODE_KANJI:1<<3};var QRErrorCorrectionLevel={L:1,M:0,Q:3,H:2};var QRMaskPattern={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};var QRUtil=function(){var PATTERN_POSITION_TABLE=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]];var G15=1<<10|1<<8|1<<5|1<<4|1<<2|1<<1|1<<0;var G18=1<<12|1<<11|1<<10|1<<9|1<<8|1<<5|1<<2|1<<0;var G15_MASK=1<<14|1<<12|1<<10|1<<4|1<<1;var _this={};var getBCHDigit=function(data){var digit=0;while(data!=0){digit+=1;data>>>=1;}return digit;};_this.getBCHTypeInfo=function(data){var d=data<<10;while(getBCHDigit(d)-getBCHDigit(G15)>=0){d^=G15<<getBCHDigit(d)-getBCHDigit(G15);}return(data<<10|d)^G15_MASK;};_this.getBCHTypeNumber=function(data){var d=data<<12;while(getBCHDigit(d)-getBCHDigit(G18)>=0){d^=G18<<getBCHDigit(d)-getBCHDigit(G18);}return data<<12|d;};_this.getPatternPosition=function(typeNumber){return PATTERN_POSITION_TABLE[typeNumber-1];};_this.getMaskFunction=function(maskPattern){switch(maskPattern){case QRMaskPattern.PATTERN000:return function(i,j){return(i+j)%2==0;};case QRMaskPattern.PATTERN001:return function(i,j){return i%2==0;};case QRMaskPattern.PATTERN010:return function(i,j){return j%3==0;};case QRMaskPattern.PATTERN011:return function(i,j){return(i+j)%3==0;};case QRMaskPattern.PATTERN100:return function(i,j){return(Math.floor(i/2)+Math.floor(j/3))%2==0;};case QRMaskPattern.PATTERN101:return function(i,j){return i*j%2+i*j%3==0;};case QRMaskPattern.PATTERN110:return function(i,j){return(i*j%2+i*j%3)%2==0;};case QRMaskPattern.PATTERN111:return function(i,j){return(i*j%3+(i+j)%2)%2==0;};default:throw'bad maskPattern:'+maskPattern;}};_this.getErrorCorrectPolynomial=function(errorCorrectLength){var a=qrPolynomial([1],0);for(var i=0;i<errorCorrectLength;i+=1){a=a.multiply(qrPolynomial([1,QRMath.gexp(i)],0));}return a;};_this.getLengthInBits=function(mode,type){if(1<=type&&type<10){switch(mode){case QRMode.MODE_NUMBER:return 10;case QRMode.MODE_ALPHA_NUM:return 9;case QRMode.MODE_8BIT_BYTE:return 8;case QRMode.MODE_KANJI:return 8;default:throw'mode:'+mode;}}else if(type<27){switch(mode){case QRMode.MODE_NUMBER:return 12;case QRMode.MODE_ALPHA_NUM:return 11;case QRMode.MODE_8BIT_BYTE:return 16;case QRMode.MODE_KANJI:return 10;default:throw'mode:'+mode;}}else if(type<41){switch(mode){case QRMode.MODE_NUMBER:return 14;case QRMode.MODE_ALPHA_NUM:return 13;case QRMode.MODE_8BIT_BYTE:return 16;case QRMode.MODE_KANJI:return 12;default:throw'mode:'+mode;}}else{throw'type:'+type;}};_this.getLostPoint=function(qrcode){var moduleCount=qrcode.getModuleCount();var lostPoint=0;for(var row=0;row<moduleCount;row+=1){for(var col=0;col<moduleCount;col+=1){var sameCount=0;var dark=qrcode.isDark(row,col);for(var r=-1;r<=1;r+=1){if(row+r<0||moduleCount<=row+r){continue;}for(var c=-1;c<=1;c+=1){if(col+c<0||moduleCount<=col+c){continue;}if(r==0&&c==0){continue;}if(dark==qrcode.isDark(row+r,col+c)){sameCount+=1;}}}if(sameCount>5){lostPoint+=3+sameCount-5;}}};for(var row=0;row<moduleCount-1;row+=1){for(var col=0;col<moduleCount-1;col+=1){var count=0;if(qrcode.isDark(row,col))count+=1;if(qrcode.isDark(row+1,col))count+=1;if(qrcode.isDark(row,col+1))count+=1;if(qrcode.isDark(row+1,col+1))count+=1;if(count==0||count==4){lostPoint+=3;}}}for(var row=0;row<moduleCount;row+=1){for(var col=0;col<moduleCount-6;col+=1){if(qrcode.isDark(row,col)&&!qrcode.isDark(row,col+1)&&qrcode.isDark(row,col+2)&&qrcode.isDark(row,col+3)&&qrcode.isDark(row,col+4)&&!qrcode.isDark(row,col+5)&&qrcode.isDark(row,col+6)){lostPoint+=40;}}}for(var col=0;col<moduleCount;col+=1){for(var row=0;row<moduleCount-6;row+=1){if(qrcode.isDark(row,col)&&!qrcode.isDark(row+1,col)&&qrcode.isDark(row+2,col)&&qrcode.isDark(row+3,col)&&qrcode.isDark(row+4,col)&&!qrcode.isDark(row+5,col)&&qrcode.isDark(row+6,col)){lostPoint+=40;}}}var darkCount=0;for(var col=0;col<moduleCount;col+=1){for(var row=0;row<moduleCount;row+=1){if(qrcode.isDark(row,col)){darkCount+=1;}}}var ratio=Math.abs(100*darkCount/moduleCount/moduleCount-50)/5;lostPoint+=ratio*10;return lostPoint;};return _this;}();var QRMath=function(){var EXP_TABLE=new Array(256);var LOG_TABLE=new Array(256);for(var i=0;i<8;i+=1){EXP_TABLE[i]=1<<i;}for(var i=8;i<256;i+=1){EXP_TABLE[i]=EXP_TABLE[i-4]^EXP_TABLE[i-5]^EXP_TABLE[i-6]^EXP_TABLE[i-8];}for(var i=0;i<255;i+=1){LOG_TABLE[EXP_TABLE[i]]=i;}var _this={};_this.glog=function(n){if(n<1){throw'glog('+n+')';}return LOG_TABLE[n];};_this.gexp=function(n){while(n<0){n+=255;}while(n>=256){n-=255;}return EXP_TABLE[n];};return _this;}();function qrPolynomial(num,shift){if(typeof num.length=='undefined'){throw num.length+'/'+shift;}var _num=function(){var offset=0;while(offset<num.length&&num[offset]==0){offset+=1;}var _num=new Array(num.length-offset+shift);for(var i=0;i<num.length-offset;i+=1){_num[i]=num[i+offset];}return _num;}();var _this={};_this.getAt=function(index){return _num[index];};_this.getLength=function(){return _num.length;};_this.multiply=function(e){var num=new Array(_this.getLength()+e.getLength()-1);for(var i=0;i<_this.getLength();i+=1){for(var j=0;j<e.getLength();j+=1){num[i+j]^=QRMath.gexp(QRMath.glog(_this.getAt(i))+QRMath.glog(e.getAt(j)));}}return qrPolynomial(num,0);};_this.mod=function(e){if(_this.getLength()-e.getLength()<0){return _this;}var ratio=QRMath.glog(_this.getAt(0))-QRMath.glog(e.getAt(0));var num=new Array(_this.getLength());for(var i=0;i<_this.getLength();i+=1){num[i]=_this.getAt(i);}for(var i=0;i<e.getLength();i+=1){num[i]^=QRMath.gexp(QRMath.glog(e.getAt(i))+ratio);}return qrPolynomial(num,0).mod(e);};return _this;};var QRRSBlock=function(){var RS_BLOCK_TABLE=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]];var qrRSBlock=function(totalCount,dataCount){var _this={};_this.totalCount=totalCount;_this.dataCount=dataCount;return _this;};var _this={};var getRsBlockTable=function(typeNumber,errorCorrectionLevel){switch(errorCorrectionLevel){case QRErrorCorrectionLevel.L:return RS_BLOCK_TABLE[(typeNumber-1)*4+0];case QRErrorCorrectionLevel.M:return RS_BLOCK_TABLE[(typeNumber-1)*4+1];case QRErrorCorrectionLevel.Q:return RS_BLOCK_TABLE[(typeNumber-1)*4+2];case QRErrorCorrectionLevel.H:return RS_BLOCK_TABLE[(typeNumber-1)*4+3];default:return undefined;}};_this.getRSBlocks=function(typeNumber,errorCorrectionLevel){var rsBlock=getRsBlockTable(typeNumber,errorCorrectionLevel);if(typeof rsBlock=='undefined'){throw'bad rs block @ typeNumber:'+typeNumber+'/errorCorrectionLevel:'+errorCorrectionLevel;}var length=rsBlock.length/3;var list=[];for(var i=0;i<length;i+=1){var count=rsBlock[i*3+0];var totalCount=rsBlock[i*3+1];var dataCount=rsBlock[i*3+2];for(var j=0;j<count;j+=1){list.push(qrRSBlock(totalCount,dataCount));}}return list;};return _this;}();var qrBitBuffer=function(){var _buffer=[];var _length=0;var _this={};_this.getBuffer=function(){return _buffer;};_this.getAt=function(index){var bufIndex=Math.floor(index/8);return(_buffer[bufIndex]>>>7-index%8&1)==1;};_this.put=function(num,length){for(var i=0;i<length;i+=1){_this.putBit((num>>>length-i-1&1)==1);}};_this.getLengthInBits=function(){return _length;};_this.putBit=function(bit){var bufIndex=Math.floor(_length/8);if(_buffer.length<=bufIndex){_buffer.push(0);}if(bit){_buffer[bufIndex]|=0x80>>>_length%8;}_length+=1;};return _this;};var qrNumber=function(data){var _mode=QRMode.MODE_NUMBER;var _data=data;var _this={};_this.getMode=function(){return _mode;};_this.getLength=function(buffer){return _data.length;};_this.write=function(buffer){var data=_data;var i=0;while(i+2<data.length){buffer.put(strToNum(data.substring(i,i+3)),10);i+=3;}if(i<data.length){if(data.length-i==1){buffer.put(strToNum(data.substring(i,i+1)),4);}else if(data.length-i==2){buffer.put(strToNum(data.substring(i,i+2)),7);}}};var strToNum=function(s){var num=0;for(var i=0;i<s.length;i+=1){num=num*10+chatToNum(s.charAt(i));}return num;};var chatToNum=function(c){if('0'<=c&&c<='9'){return c.charCodeAt(0)-'0'.charCodeAt(0);}throw'illegal char :'+c;};return _this;};var qrAlphaNum=function(data){var _mode=QRMode.MODE_ALPHA_NUM;var _data=data;var _this={};_this.getMode=function(){return _mode;};_this.getLength=function(buffer){return _data.length;};_this.write=function(buffer){var s=_data;var i=0;while(i+1<s.length){buffer.put(getCode(s.charAt(i))*45+getCode(s.charAt(i+1)),11);i+=2;}if(i<s.length){buffer.put(getCode(s.charAt(i)),6);}};var getCode=function(c){if('0'<=c&&c<='9'){return c.charCodeAt(0)-'0'.charCodeAt(0);}else if('A'<=c&&c<='Z'){return c.charCodeAt(0)-'A'.charCodeAt(0)+10;}else{switch(c){case' ':return 36;case'$':return 37;case'%':return 38;case'*':return 39;case'+':return 40;case'-':return 41;case'.':return 42;case'/':return 43;case':':return 44;default:throw'illegal char :'+c;}}};return _this;};var qr8BitByte=function(data){var _mode=QRMode.MODE_8BIT_BYTE;var _data=data;var _bytes=qrcode.stringToBytes(data);var _this={};_this.getMode=function(){return _mode;};_this.getLength=function(buffer){return _bytes.length;};_this.write=function(buffer){for(var i=0;i<_bytes.length;i+=1){buffer.put(_bytes[i],8);}};return _this;};var qrKanji=function(data){var _mode=QRMode.MODE_KANJI;var _data=data;var stringToBytes=qrcode.stringToBytesFuncs['SJIS'];if(!stringToBytes){throw'sjis not supported.';}!function(c,code){var test=stringToBytes(c);if(test.length!=2||(test[0]<<8|test[1])!=code){throw'sjis not supported.';}}('\\\\u53cb',0x9746);var _bytes=stringToBytes(data);var _this={};_this.getMode=function(){return _mode;};_this.getLength=function(buffer){return~~(_bytes.length/2);};_this.write=function(buffer){var data=_bytes;var i=0;while(i+1<data.length){var c=(0xff&data[i])<<8|0xff&data[i+1];if(0x8140<=c&&c<=0x9FFC){c-=0x8140;}else if(0xE040<=c&&c<=0xEBBF){c-=0xC140;}else{throw'illegal char at '+(i+1)+'/'+c;}c=(c>>>8&0xff)*0xC0+(c&0xff);buffer.put(c,13);i+=2;}if(i<data.length){throw'illegal char at '+(i+1);}};return _this;};var byteArrayOutputStream=function(){var _bytes=[];var _this={};_this.writeByte=function(b){_bytes.push(b&0xff);};_this.writeShort=function(i){_this.writeByte(i);_this.writeByte(i>>>8);};_this.writeBytes=function(b,off,len){off=off||0;len=len||b.length;for(var i=0;i<len;i+=1){_this.writeByte(b[i+off]);}};_this.writeString=function(s){for(var i=0;i<s.length;i+=1){_this.writeByte(s.charCodeAt(i));}};_this.toByteArray=function(){return _bytes;};_this.toString=function(){var s='';s+='[';for(var i=0;i<_bytes.length;i+=1){if(i>0){s+=',';}s+=_bytes[i];}s+=']';return s;};return _this;};var base64EncodeOutputStream=function(){var _buffer=0;var _buflen=0;var _length=0;var _base64='';var _this={};var writeEncoded=function(b){_base64+=String.fromCharCode(encode(b&0x3f));};var encode=function(n){if(n<0){}else if(n<26){return 0x41+n;}else if(n<52){return 0x61+(n-26);}else if(n<62){return 0x30+(n-52);}else if(n==62){return 0x2b;}else if(n==63){return 0x2f;}throw'n:'+n;};_this.writeByte=function(n){_buffer=_buffer<<8|n&0xff;_buflen+=8;_length+=1;while(_buflen>=6){writeEncoded(_buffer>>>_buflen-6);_buflen-=6;}};_this.flush=function(){if(_buflen>0){writeEncoded(_buffer<<6-_buflen);_buffer=0;_buflen=0;}if(_length%3!=0){var padlen=3-_length%3;for(var i=0;i<padlen;i+=1){_base64+='=';}}};_this.toString=function(){return _base64;};return _this;};var base64DecodeInputStream=function(str){var _str=str;var _pos=0;var _buffer=0;var _buflen=0;var _this={};_this.read=function(){while(_buflen<8){if(_pos>=_str.length){if(_buflen==0){return-1;}throw'unexpected end of file./'+_buflen;}var c=_str.charAt(_pos);_pos+=1;if(c=='='){_buflen=0;return-1;}else if(c.match(/^\\\\s$/)){continue;}_buffer=_buffer<<6|decode(c.charCodeAt(0));_buflen+=6;}var n=_buffer>>>_buflen-8&0xff;_buflen-=8;return n;};var decode=function(c){if(0x41<=c&&c<=0x5a){return c-0x41;}else if(0x61<=c&&c<=0x7a){return c-0x61+26;}else if(0x30<=c&&c<=0x39){return c-0x30+52;}else if(c==0x2b){return 62;}else if(c==0x2f){return 63;}else{throw'c:'+c;}};return _this;};var gifImage=function(width,height){var _width=width;var _height=height;var _data=new Array(width*height);var _this={};_this.setPixel=function(x,y,pixel){_data[y*_width+x]=pixel;};_this.write=function(out){out.writeString('GIF87a');out.writeShort(_width);out.writeShort(_height);out.writeByte(0x80);out.writeByte(0);out.writeByte(0);out.writeByte(0x00);out.writeByte(0x00);out.writeByte(0x00);out.writeByte(0xff);out.writeByte(0xff);out.writeByte(0xff);out.writeString(',');out.writeShort(0);out.writeShort(0);out.writeShort(_width);out.writeShort(_height);out.writeByte(0);var lzwMinCodeSize=2;var raster=getLZWRaster(lzwMinCodeSize);out.writeByte(lzwMinCodeSize);var offset=0;while(raster.length-offset>255){out.writeByte(255);out.writeBytes(raster,offset,255);offset+=255;}out.writeByte(raster.length-offset);out.writeBytes(raster,offset,raster.length-offset);out.writeByte(0x00);out.writeString(';');};var bitOutputStream=function(out){var _out=out;var _bitLength=0;var _bitBuffer=0;var _this={};_this.write=function(data,length){if(data>>>length!=0){throw'length over';}while(_bitLength+length>=8){_out.writeByte(0xff&(data<<_bitLength|_bitBuffer));length-=8-_bitLength;data>>>=8-_bitLength;_bitBuffer=0;_bitLength=0;}_bitBuffer=data<<_bitLength|_bitBuffer;_bitLength=_bitLength+length;};_this.flush=function(){if(_bitLength>0){_out.writeByte(_bitBuffer);}};return _this;};var getLZWRaster=function(lzwMinCodeSize){var clearCode=1<<lzwMinCodeSize;var endCode=(1<<lzwMinCodeSize)+1;var bitLength=lzwMinCodeSize+1;var table=lzwTable();for(var i=0;i<clearCode;i+=1){table.add(String.fromCharCode(i));}table.add(String.fromCharCode(clearCode));table.add(String.fromCharCode(endCode));var byteOut=byteArrayOutputStream();var bitOut=bitOutputStream(byteOut);bitOut.write(clearCode,bitLength);var dataIndex=0;var s=String.fromCharCode(_data[dataIndex]);dataIndex+=1;while(dataIndex<_data.length){var c=String.fromCharCode(_data[dataIndex]);dataIndex+=1;if(table.contains(s+c)){s=s+c;}else{bitOut.write(table.indexOf(s),bitLength);if(table.size()<0xfff){if(table.size()==1<<bitLength){bitLength+=1;}table.add(s+c);}s=c;}}bitOut.write(table.indexOf(s),bitLength);bitOut.write(endCode,bitLength);bitOut.flush();return byteOut.toByteArray();};var lzwTable=function(){var _map={};var _size=0;var _this={};_this.add=function(key){if(_this.contains(key)){throw'dup key:'+key;}_map[key]=_size;_size+=1;};_this.size=function(){return _size;};_this.indexOf=function(key){return _map[key];};_this.contains=function(key){return typeof _map[key]!='undefined';};return _this;};return _this;};var createDataURL=function(width,height,getPixel){var gif=gifImage(width,height);for(var y=0;y<height;y+=1){for(var x=0;x<width;x+=1){gif.setPixel(x,y,getPixel(x,y));}}var b=byteArrayOutputStream();gif.write(b);var base64=base64EncodeOutputStream();var bytes=b.toByteArray();for(var i=0;i<bytes.length;i+=1){base64.writeByte(bytes[i]);}base64.flush();return'data:image/gif;base64,'+base64;};return qrcode;}();";
/* پوسته اختصاصی GOD — یک‌بار تعریف، مشترک بین پنل و صفحه اشتراک */
const GOD_CSS_CORE = "\n/* ---------- پوسته اختصاصی GOD (مشترک بین پنل و صفحه اشتراک) ---------- */\nbody{background:radial-gradient(900px 520px at 88% -8%,rgba(var(--p),.30),transparent 62%),radial-gradient(760px 480px at -5% 108%,rgba(var(--g),.13),transparent 62%),var(--bg0)!important;background-attachment:fixed!important}\n.t3d,.card3d,.hero3d,.card3d .halo{transform:none!important;animation:none!important}\n.card,.panel-card,.stat,.tgcard{border-radius:18px;border:1px solid var(--line);\n  -webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);\n  box-shadow:0 12px 34px rgba(8,3,24,.55),inset 0 1px 0 rgba(255,255,255,.05);transition:border-color .2s,box-shadow .2s}\n.panel-card:hover,.stat:hover{border-color:var(--line2);box-shadow:0 14px 38px rgba(8,3,24,.6),0 0 0 1px rgba(var(--g),.10),inset 0 1px 0 rgba(255,255,255,.06)}\n.btn:not(.ghost){background:var(--accGrad)!important;color:#1b1303!important;font-weight:800;border:0!important;\n  box-shadow:0 8px 20px rgba(var(--g),.22),inset 0 1px 0 rgba(255,255,255,.35);transition:transform .15s,filter .15s}\n.btn:not(.ghost):hover{filter:brightness(1.08);transform:translateY(-1px)}\n.btn.ghost{color:var(--txt);background:rgba(var(--p),.10)!important;border:1px solid var(--line2)!important}\n.btn.ghost:hover{background:rgba(var(--p),.20)!important}\ninput:not([type=checkbox]):not([type=radio]),select,textarea{border-color:var(--line)!important}\ninput:focus,select:focus,textarea:focus{border-color:rgba(var(--g),.65)!important;box-shadow:0 0 0 3px rgba(var(--p),.22)!important;outline:none}\n.nav button{position:relative;border-radius:12px;transition:background .18s,color .18s}\n.nav button:hover{background:rgba(var(--p),.12)}\n.nav button.act{background:linear-gradient(90deg,rgba(var(--p),.26),rgba(var(--g),.10));color:var(--accHi);box-shadow:inset -3px 0 0 var(--blue)}\n.panel-card h2 .ln{background:linear-gradient(90deg,rgba(var(--g),.55),rgba(var(--p),.0))!important}\n.stat .sic,.panel-card h2 .hic,.sic,.hic{background:rgba(var(--p),.18)!important;color:var(--accHi)!important;border:1px solid var(--line2)!important;box-shadow:none!important}\n.stat .sic svg,.panel-card h2 .hic svg{color:var(--accHi)!important}\n::-webkit-scrollbar{width:9px;height:9px}::-webkit-scrollbar-thumb{background:rgba(var(--p),.45);border-radius:9px}::-webkit-scrollbar-track{background:transparent}\n::selection{background:rgba(var(--g),.35)}\n@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}\n\n/* نوار اعلان سراسری و حالت تعمیر */\n#god-banner-bar{position:sticky;top:0;z-index:70;padding:9px 14px;text-align:center;font-weight:700;font-size:13px;line-height:1.7;\n  background:linear-gradient(90deg,rgba(var(--p),.30),rgba(var(--g),.18));border-bottom:1px solid var(--line2);color:var(--accHi);\n  -webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}\n#god-banner-bar.maint{background:rgba(255,176,32,.16);color:#ffd27a;border-bottom-color:rgba(255,176,32,.45)}\n";
const GOD_CSS_PANEL = GOD_CSS_CORE + "\n/* هدر فشرده داشبورد */\n#sec-dash .hero-chips .chip:not(.on):not(#hero-users):not(#hero-req){display:none}\n#sec-dash .hero-in{padding:14px 16px;gap:14px}\n#sec-dash .hero-logo{width:54px;height:54px}\n\n/* شبکه کارت‌های آمار */\n#sec-dash .g-stats{grid-template-columns:repeat(auto-fit,minmax(150px,1fr))!important}\n\n/* دسترسی سریع داشبورد */\n.god-quick{margin-top:14px;display:grid;gap:14px;grid-template-columns:1fr}\n.gq-actions{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}\n.gq-tile{display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 8px;border-radius:14px;cursor:pointer;\n  background:var(--card);border:1px solid var(--line);color:var(--txt);font:700 12.5px/1.3 inherit;transition:border-color .15s,background .15s}\n.gq-tile:hover{border-color:var(--line2);background:rgba(var(--p),.16)}\n.gq-tile svg{width:24px;height:24px;color:var(--accHi)}\n#gq-msg{font-size:12px;color:var(--mut);min-height:16px;text-align:center}\n.gq-row{display:grid;grid-template-columns:1fr auto;gap:6px 10px;align-items:center;padding:10px 0;border-bottom:1px dashed var(--line)}\n.gq-row:last-child{border-bottom:0}\n.gq-name{font-weight:700;direction:ltr;text-align:right}\n.gq-chip{font-size:11.5px;padding:3px 10px;border-radius:99px;border:1px solid var(--line2);color:var(--accHi)}\n.gq-chip.bad{color:#ff8a9b;border-color:rgba(255,84,112,.5);background:rgba(255,84,112,.08)}\n.gq-chip.warn{color:#ffd27a;border-color:rgba(255,176,32,.5);background:rgba(255,176,32,.08)}\n.gq-chip.off{color:var(--mut);border-color:var(--line)}\n\n.gq-empty{padding:16px 0;text-align:center;color:var(--mut)}\n\n\n/* ناوبری پایین صفحه در موبایل */\n@media (max-width:900px){\n  aside{position:fixed!important;top:auto!important;bottom:0;left:0;right:0;width:100%!important;height:auto!important;\n    flex-direction:row!important;justify-content:space-around;align-items:stretch!important;gap:0!important;\n    padding:6px 4px calc(6px + env(safe-area-inset-bottom))!important;z-index:60;overflow:visible!important;\n    border-left:0!important;border-top:1px solid var(--line2);background:rgba(9,5,18,.93)!important;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}\n  .side-brand,.side-foot{display:none!important}\n  .nav{flex:1;flex-direction:row!important;justify-content:space-around;gap:0!important}\n  .nav button{flex:1;min-width:0;flex-direction:column!important;gap:3px!important;padding:6px 2px!important;border-radius:12px;box-shadow:none!important}\n  .nav button.act{box-shadow:inset 0 -3px 0 var(--blue)!important;border-radius:12px 12px 4px 4px}\n  .nav button svg{width:21px;height:21px}\n  .nav button span.txt{display:block!important;font-size:10px!important;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n  .nav .cnt{top:1px!important;left:50%!important;margin:0 0 0 8px!important}\n  main{padding:14px 13px 100px!important}\n  .gq-actions{grid-template-columns:repeat(2,1fr)}\n}\n@media (min-width:901px){.god-quick{grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);align-items:start}.gq-actions{grid-template-columns:repeat(2,1fr)}}\n\n/* بخش ابزارها */\n#sec-tools textarea,#sec-tools input[type=text]{width:100%;background:var(--card2);border:1px solid var(--line);border-radius:12px;color:var(--txt);padding:11px 13px;font:inherit;outline:none}\n#sec-tools textarea:focus,#sec-tools input[type=text]:focus{border-color:var(--line2)}\n#sec-tools .row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}\n#sec-tools .note{margin-bottom:10px}\n.tl-out{margin-top:10px;font-size:12.5px;color:var(--mut);white-space:pre-wrap;word-break:break-word}\n.tl-link{direction:ltr;text-align:left;font-size:12.5px;word-break:break-all;color:var(--accHi)}\n.btn.danger{background:linear-gradient(135deg,#b91c1c,#ef4444)!important;color:#fff!important}\n.tk{border:1px solid var(--line);border-radius:12px;padding:12px;margin-top:10px}\n.tk-h{display:flex;justify-content:space-between;gap:8px;font-weight:700;flex-wrap:wrap}\n.tk-m{margin-top:8px;font-size:12.5px;color:var(--mut);white-space:pre-wrap;word-break:break-word}\n.tk-r{margin-top:8px}\n\n/* کارت‌های جمع‌شونده (آکاردئونی) */\n.panel-card.acc>h2{cursor:pointer;user-select:none;margin-bottom:0}\n.panel-card.acc>h2::after{content:'';flex:none;width:8px;height:8px;margin-inline-start:8px;margin-top:-3px;border:solid var(--accHi);border-width:0 2px 2px 0;transform:rotate(45deg);transition:transform .2s,margin .2s}\n.panel-card.acc.open>h2::after{transform:rotate(-135deg);margin-top:4px}\n.panel-card.acc>.acc-body{display:none;margin-top:14px}\n.panel-card.acc.open>.acc-body{display:block;animation:accIn .2s ease}\n@keyframes accIn{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}\n\n#sec-tools .btn.ghost.on{border-color:var(--blue)!important;color:var(--accHi);box-shadow:0 0 0 2px rgba(var(--g),.25)}\n\n";
const GOD_CSS_SUB = GOD_CSS_CORE;
// جدول رشته‌های رمزنگاری‌شده بخش‌های حساس هسته

const GOD_AVATAR = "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";
var N = "1.1.0";
var It = _k(207);
var mt = "panel_settings";
var kt = "panel_users";
var he = [_k(0), _k(1), _k(2), _k(3), _k(4), _k(5)];
var gr = [_k(0), _k(1), _k(2), _k(3)];
var be = [_k(6), _k(7), _k(8), _k(9)];
var z = "https://t.me/godp_panel";
var Zt = {
  mci: {
    fa: "همراه اول"
  },
  irancell: {
    fa: "ایرانسل"
  },
  rightel: {
    fa: "رایتل"
  },
  mkb: {
    fa: "مخابرات"
  },
  fiber: {
    fa: "فیبر نوری"
  },
  modem: {
    fa: "مودم TD-LTE"
  }
};
function Jt(a8) {
  let a10 = String(a8 || "").trim().toLowerCase();
  if (Zt[a10] || __IPC && /^c[a-z0-9]{7}$/.test(a10) && __IPC.cats.some(function (_c) {
    return _c.id === a10;
  })) {
    return a10;
  } else {
    return "";
  }
}
var te = {
  chrome: {
    fa: "کروم (Chrome)"
  },
  firefox: {
    fa: "فایرفاکس (Firefox)"
  },
  safari: {
    fa: "سافاری (Safari)"
  },
  ios: {
    fa: "آیفون (iOS)"
  },
  android: {
    fa: "اندروید (Android)"
  },
  edge: {
    fa: "اج (Edge)"
  },
  random: {
    fa: "تصادفی (Random)"
  }
};
function dt(a15) {
  let a17 = String(a15 || "").trim().toLowerCase();
  if (te[a17]) {
    return a17;
  } else {
    return "chrome";
  }
}
var ft = new TextEncoder();
var hr = new TextDecoder();
function _t(a20) {
  let a22 = "";
  for (let a25 = 0; a25 < a20.length; a25++) {
    a22 += a20[a25].toString(16).padStart(2, _k(21));
  }
  return a22;
}
function br(a26) {
  let a28 = _t(a26);
  return a28.slice(0, 8) + _k(48) + a28.slice(8, 12) + _k(48) + a28.slice(12, 16) + _k(48) + a28.slice(16, 20) + _k(48) + a28.slice(20, 32);
}
function vr(a39, a40) {
  let a42 = new Uint8Array(a39.length + a40.length);
  a42.set(a39, 0);
  a42.set(a40, a39.length);
  return a42;
}
function pt(a45) {
  let a47 = new Uint8Array(a45 || 16);
  crypto.getRandomValues(a47);
  return _t(a47);
}
function g(a52, a53, a54) {
  const a56 = {
    [_k(54)]: "application/json; charset=utf-8",
    [_k(235)]: "no-store"
  };
  if (a54) {
    Object.assign(a56, a54);
  }
  return new Response(JSON.stringify(a52), {
    status: a53 || 200,
    headers: a56
  });
}
function ve(a59) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(a59);
}
function mr(a60) {
  for (a60 = a60.replace(/-/g, "+").replace(/_/g, _k(140)); a60.length % 4;) {
    a60 += "=";
  }
  let a62 = atob(a60);
  let a63 = new Uint8Array(a62.length);
  for (let a70 = 0; a70 < a62.length; a70++) {
    a63[a70] = a62.charCodeAt(a70);
  }
  return a63;
}
function xr(a71) {
  let a73 = {};
  (a71 || "").split(";").forEach(function (a84) {
    let a88 = a84.indexOf("=");
    if (a88 > -1) {
      a73[a84.slice(0, a88).trim()] = a84.slice(a88 + 1).trim();
    }
  });
  return a73;
}
function me(a89) {
  if (!a89) {
    return {
      h: "",
      p: null
    };
  }
  if (a89.indexOf(_k(20)) > -1) {
    return {
      h: a89,
      p: null
    };
  }
  let a91 = a89.lastIndexOf(_k(19));
  if (a91 > -1 && /^\d+$/.test(a89.slice(a91 + 1))) {
    return {
      h: a89.slice(0, a91),
      p: +a89.slice(a91 + 1)
    };
  } else {
    return {
      h: a89,
      p: null
    };
  }
}
function Y(a96) {
  return (a96 || "").trim().replace(/^https?:\/\//i, "").replace(/\/+.*$/, "");
}
async function F(a100) {
  try {
    return await a100.json();
  } catch {
    return {};
  }
}
function Nt(a101) {
  return new Promise(function (_1) {
    setTimeout(_1, a101);
  });
}
function xe(a107) {
  a107 = +a107 || 0;
  let a109 = [_k(10), _k(11), _k(12), _k(13), _k(14), _k(15)];
  let a110 = 0;
  while (Math.abs(a107) >= 1024 && a110 < a109.length - 1) {
    a107 /= 1024;
    a110++;
  }
  return (a110 === 0 ? a107 : a107.toFixed(2)) + _k(16) + a109[a110];
}
function Ot(a123) {
  let a125 = (a123 || "").split(_k(17));
  if (a125.length !== 4) {
    return null;
  }
  let a126 = 0;
  for (let _2 = 0; _2 < 4; _2++) {
    let _3 = +a125[_2];
    if (!(_3 >= 0) || !(_3 <= 255)) {
      return null;
    }
    a126 = a126 * 256 + _3;
  }
  return a126 >>> 0;
}
function ee(a145) {
  a145 = (a145 || "").toLowerCase();
  if (a145.includes(_k(18))) {
    a145 = a145.split(_k(18))[0];
  }
  if (!a145.includes(_k(19))) {
    return null;
  }
  let a147 = a145.includes(_k(20));
  let a148 = [];
  let a149 = [];
  if (a147) {
    let _4 = a145.split(_k(20));
    if (_4.length > 2) {
      return null;
    }
    a148 = _4[0] ? _4[0].split(_k(19)) : [];
    a149 = _4[1] ? _4[1].split(_k(19)) : [];
  } else {
    a148 = a145.split(_k(19));
  }
  let a150 = function (_5) {
    if (_5.length && _5[_5.length - 1].includes(_k(17))) {
      let _6 = Ot(_5[_5.length - 1]);
      if (_6 === null) {
        return null;
      }
      _5 = _5.slice(0, -1);
      _5.push((_6 >>> 16 & 65535).toString(16), (_6 & 65535).toString(16));
    }
    return _5;
  };
  a148 = a150(a148);
  a149 = a150(a149);
  if (a148 === null || a149 === null) {
    return null;
  }
  let a151;
  if (a147) {
    let _7 = 8 - a148.length - a149.length;
    if (_7 < 1) {
      return null;
    }
    a151 = a148.concat(Array(_7).fill(_k(21)), a149);
  } else {
    if (a148.length !== 8) {
      return null;
    }
    a151 = a148;
  }
  let a152 = 0x0n;
  for (let _8 = 0; _8 < a151.length; _8++) {
    let _9 = a151[_8];
    if (!new RegExp(_k(22), "").test(_9)) {
      return null;
    }
    a152 = a152 << 0x10n | BigInt(parseInt(_9, 16));
  }
  return a152;
}
var yr = "162.158.0.0/15 172.64.0.0/13 173.245.48.0/20 103.21.244.0/22 103.22.200.0/22 103.31.4.0/22 141.101.64.0/18 108.162.192.0/18 190.93.240.0/20 188.114.96.0/20 197.234.240.0/22 198.41.128.0/17 131.0.72.0/22 104.16.0.0/13 104.24.0.0/14".split(_k(16)).map(function (a196) {
  let a198 = a196.split(_k(140));
  return [Ot(a198[0]), 32 - +a198[1]];
});
function re(a203) {
  return yr.some(function (_b) {
    return a203 >>> _b[1] === _b[0] >>> _b[1];
  });
}
var wr = ["2400:cb00::/32", "2606:4700::/32", "2803:f800::/32", "2405:b500::/32", "2405:8100::/32", "2a06:98c0::/29", "2c0f:f248::/32"].map(function (a217) {
  let a219 = a217.split(_k(140));
  let a220 = BigInt(128 - +a219[1]);
  return [ee(a219[0]) >> a220, a220];
});
function ye(a227) {
  if (a227 >> 0x20n === 0xffffn) {
    return re(Number(a227 & 0xffffffffn));
  } else {
    return wr.some(function (_c) {
      return a227 >> _c[1] === _c[0];
    });
  }
}
var Bt = new Map();
async function kr(a240) {
  let a242 = Date.now();
  let a243 = Bt.get(a240);
  if (a243 && a243.exp > a242) {
    return a243.v;
  }
  let a244 = false;
  try {
    for (let _d of [_k(23), _k(24)]) {
      let _f = await fetch(_k(25) + encodeURIComponent(a240) + _k(26) + _d, {
        headers: {
          accept: _k(27)
        },
        signal: AbortSignal.timeout(4000)
      });
      if (!_f.ok) {
        continue;
      }
      let _g = ((await _f.json()).Answer || []).filter(function (_h) {
        if (_d === _k(23)) {
          return _h.type === 1;
        } else {
          return _h.type === 28;
        }
      }).map(function (_i) {
        return _i.data;
      });
      for (let _j of _g) {
        if (_d === _k(23)) {
          let _k = Ot(_j);
          if (_k !== null && re(_k)) {
            a244 = true;
            break;
          }
        } else {
          let _l = ee(_j);
          if (_l !== null && ye(_l)) {
            a244 = true;
            break;
          }
        }
      }
      if (a244 || _g.length) {
        break;
      }
    }
  } catch {
    a244 = false;
  }
  if (Bt.size > 500) {
    Bt.clear();
  }
  Bt.set(a240, {
    v: a244,
    exp: a242 + 600000
  });
  return a244;
}
function _r(a283) {
  if (a283.length < 24) {
    return {
      need: 24
    };
  }
  let a285 = 18 + a283[17];
  if (a283.length < a285 + 3) {
    return {
      need: a285 + 3
    };
  }
  let a286 = a283[a285];
  let a287 = a283[a285 + 1] << 8 | a283[a285 + 2];
  let a288 = a285 + 3;
  let a289 = a283[a288];
  let a290;
  let a291;
  if (a289 === 1) {
    a290 = 4;
  } else if (a289 === 2) {
    if (a283.length < a288 + 2) {
      return {
        need: a288 + 2
      };
    }
    a290 = a283[a288 + 1];
  } else if (a289 === 3) {
    a290 = 16;
  } else {
    throw new Error(_k(28));
  }
  let a292 = a288 + 1 + (a289 === 2 ? 1 : 0);
  let a293 = a292 + a290;
  if (a283.length < a293) {
    return {
      need: a293
    };
  }
  if (a289 === 1) {
    a291 = Array.from(a283.slice(a292, a292 + 4)).join(_k(17));
  } else if (a289 === 2) {
    a291 = hr.decode(a283.slice(a292, a292 + a290));
  } else {
    let _m = [];
    for (let _n = 0; _n < 8; _n++) {
      _m.push((a283[a292 + _n * 2] << 8 | a283[a292 + _n * 2 + 1]).toString(16));
    }
    a291 = _m.join(_k(19));
  }
  return {
    uuid: br(a283.slice(1, 17)),
    cmd: a286,
    port: a287,
    address: a291,
    headerLen: a293
  };
}
function Cr(a339, a340) {
  return new ReadableStream({
    start(_o) {
      if (a340 && a340.length) {
        _o.enqueue(a340);
      }
      a339.addEventListener(_k(29), function (_p) {
        let _q = _p.data;
        try {
          _o.enqueue(typeof _q == _k(30) ? ft.encode(_q) : new Uint8Array(_q));
        } catch {}
      });
      a339.addEventListener(_k(31), function () {
        try {
          _o.close();
        } catch {}
      });
      a339.addEventListener(_k(32), function () {
        try {
          _o.error(new Error(_k(33)));
        } catch {}
      });
    },
    cancel() {
      try {
        a339.close();
      } catch {}
    }
  });
}
function we(a365, a366) {
  const a368 = {
    hostname: a365.h,
    port: a365.p || a366
  };
  let a369 = Wa(a368);
  return a369.opened.then(function () {
    return a369;
  }).catch(function (_s) {
    try {
      a369.close();
    } catch {}
    throw _s;
  });
}
function ke(a387, a388) {
  return new Promise(function (_u, _v) {
    let _w = a387.length;
    let _x = false;
    let _y = [];
    if (!_w) {
      _v(new Error(_k(34)));
      return;
    }
    a387.forEach(function (_z) {
      we(_z, a388).then(function (_10) {
        if (_x) {
          try {
            _10.close();
          } catch {}
          return;
        }
        _x = true;
        _u(_10);
      }).catch(function (_11) {
        _y.push(_z.h + _k(35) + (_11 && _11.message || _11) + _k(36));
        if (--_w === 0 && !_x) {
          _x = true;
          _v(new Error(_k(37) + _y.join(_k(38))));
        }
      });
    });
  });
}
async function Sr(a433, a434, a435, a436) {
  let a438 = false;
  let a439 = Ot(a433);
  if (a439 !== null) {
    a438 = re(a439);
  } else if (a433.indexOf(_k(19)) > -1) {
    let _12 = ee(a433);
    a438 = _12 !== null && ye(_12);
  } else {
    a438 = await kr(a433);
  }
  let a440 = [];
  for (let _13 of a435[_k(39)]) {
    let _14 = me(_13);
    if (_14.h) {
      a440.push(_14);
    }
  }
  const a441 = {
    h: a433,
    p: null
  };
  try {
    if (a438) {
      let _15 = a440.concat([a441]);
      let _16 = await ke(_15, a434);
      a436(_k(40) + a433 + _k(19) + a434 + _k(41) + _15.length + _k(36));
      return _16;
    }
    try {
      return await we(a441, a434);
    } catch (_17) {
      if (!a440.length) {
        throw _17;
      }
      let _18 = await ke(a440, a434);
      a436(_k(40) + a433 + _k(19) + a434 + _k(42) + a440.length + _k(43));
      return _18;
    }
  } catch (_19) {
    throw new Error(_k(44) + a433 + _k(19) + a434 + _k(45) + (_19 && _19.message || _19));
  }
}
function Mr(a522) {
  let a524 = "";
  for (let _1a = 0; _1a < a522.length; _1a++) {
    a524 += String.fromCharCode(a522[_1a]);
  }
  return btoa(a524).replace(new RegExp(_k(46), _k(47)), _k(48)).replace(new RegExp(_k(49), _k(47)), _k(50)).replace(new RegExp(_k(51), ""), "");
}
async function Tr(a528, a529, a530, a531) {
  a528.send(new Uint8Array([0, 0]));
  if (a531) {
    a531(0, 2);
  }
  let a533 = a530 && a530.length ? a530 : null;
  try {
    while (true) {
      let _1b = a533;
      a533 = null;
      if (!_1b) {
        let _1d = await a529.read();
        if (_1d.done) {
          break;
        }
        _1b = _1d.value;
      }
      if (!_1b || !_1b.length) {
        continue;
      }
      if (a531) {
        a531(_1b.length, 0);
      }
      let _1c = null;
      try {
        let _1e = await fetch(_k(52), {
          method: _k(53),
          headers: {
            [_k(54)]: _k(55),
            accept: _k(55)
          },
          body: _1b,
          signal: AbortSignal.timeout(8000)
        });
        if (_1e.ok) {
          _1c = new Uint8Array(await _1e.arrayBuffer());
        }
      } catch {}
      if (!_1c || !_1c.length) {
        try {
          let _1f = await fetch(_k(56) + Mr(_1b), {
            headers: {
              accept: _k(55)
            },
            signal: AbortSignal.timeout(8000)
          });
          if (_1f.ok) {
            _1c = new Uint8Array(await _1f.arrayBuffer());
          }
        } catch {}
      }
      if (!_1c || !_1c.length) {
        console.log(_k(57));
        break;
      }
      a528.send(new Uint8Array([_1c.length >> 8 & 255, _1c.length & 255]));
      a528.send(_1c);
      if (a531) {
        a531(0, _1c.length + 2);
      }
    }
  } catch (_1g) {
    console.log(_k(58) + (_1g && _1g.message || _1g));
  }
  try {
    a528.close();
  } catch {}
}
var Lt = new Map();
var Vt = 1000;
function Br(a555, a556) {
  if (!a556 || a556 <= 0) {
    return async function () {};
  }
  let a558 = a556 * 125000;
  if (Lt.size > 2000) {
    Lt.clear();
  }
  let a559 = Lt.get(a555);
  if (!a559) {
    a559 = {
      next: Date.now() - Vt
    };
    Lt.set(a555, a559);
  }
  return async function (_1h) {
    if (!_1h) {
      return;
    }
    let _1i = Date.now();
    if (a559.next < _1i - Vt) {
      a559.next = _1i - Vt;
    }
    a559.next += _1h / a558 * 1000;
    let _1j = a559.next - Date.now();
    if (_1j > 0) {
      await Nt(_1j);
    }
  };
}
var Q = new Map();
var _e = new Map();
var Ct = new Map();
var jt = new Map();
var Lr = 1800000;
var qr = 10485760;
var Ar = 900000;
var Er = 600000;
var Pr = 600000;
var zr = 30000;
function qt(a588, a589, a590) {
  let a591 = Q.get(a588);
  const a592 = {
    up: 0
  };
  a592.down = 0;
  if (!a591) {
    a591 = a592;
    Q.set(a588, a591);
  }
  a591.up += a589;
  a591.down += a590;
}
function Ut(a593) {
  return _k(59) + a593;
}
function jr(a597) {
  let a598 = Q.get(a597);
  const a599 = {
    up: a598 && a598.up || 0
  };
  a599.down = a598 && a598.down || 0;
  return a599;
}
function Ce(a600) {
  const a601 = {
    up: 0
  };
  a601.down = 0;
  Q.set(a600, a601);
  Ct.delete(a600);
  jt.delete(a600);
}
async function nt(a602, a603, a604) {
  let a606 = jr(a603);
  const a607 = {
    up: a606.up,
    down: a606.down
  };
  if (!a602.KV) {
    return a607;
  }
  let a608 = Date.now();
  let a609 = Ct.get(a603);
  if (!a604 && a609 && a608 - a609.t < zr) {
    return {
      up: a609.v.up + a606.up,
      down: a609.v.down + a606.down,
      f: a609.v.f || 0
    };
  }
  try {
    E(_k(60));
    let _1k = await a602.KV.get(Ut(a603), _k(61));
    let _1l = {
      up: _1k && _1k.up || 0,
      down: _1k && _1k.down || 0,
      f: _1k && _1k.f || 0
    };
    const _1m = {
      v: _1l,
      t: a608
    };
    Ct.set(a603, _1m);
    return {
      up: _1l.up + a606.up,
      down: _1l.down + a606.down,
      f: _1l.f
    };
  } catch {
    if (a609) {
      return {
        up: a609.v.up + a606.up,
        down: a609.v.down + a606.down
      };
    } else {
      return {
        up: a606.up,
        down: a606.down
      };
    }
  }
}
function At(a640, a641, a642) {
  let a644 = Q.get(a641);
  if (!a644 || !a644.up && !a644.down) {
    return Promise.resolve();
  }
  let a645 = Date.now();
  let a646 = a644.up + a644.down > qr;
  let a647 = a642 ? Er : a646 ? Ar : Lr;
  if (a645 - (jt.get(a641) || 0) < a647) {
    return Promise.resolve();
  }
  jt.set(a641, a645);
  Q.set(a641, {
    up: 0,
    down: 0
  });
  let a648 = a644.up;
  let a649 = a644.down;
  if (!a640.KV) {
    return Promise.resolve();
  }
  let a650 = (_e.get(a641) || Promise.resolve()).then(async function () {
    for (let _1n = 0; _1n < 3; _1n++) {
      try {
        let _1o = await nt(a640, a641, true);
        if (_1o.f && Date.now() - _1o.f < Pr) {
          let _1q = Q.get(a641) || {
            up: 0,
            down: 0
          };
          _1q.up += a648;
          _1q.down += a649;
          Q.set(a641, _1q);
          Ct.set(a641, {
            v: {
              up: _1o.up,
              down: _1o.down,
              f: _1o.f
            },
            t: Date.now()
          });
          return;
        }
        let _1p = {
          up: _1o.up + a648,
          down: _1o.down + a649,
          f: Date.now()
        };
        await ie(a640, Ut(a641), JSON.stringify(_1p), 2);
        Ct.set(a641, {
          v: {
            up: _1p.up,
            down: _1p.down,
            f: _1p.f
          },
          t: Date.now()
        });
        return;
      } catch (_1r) {
        if (_1n === 2) {
          let _1s = Q.get(a641) || {
            up: 0,
            down: 0
          };
          _1s.up += a648;
          _1s.down += a649;
          Q.set(a641, _1s);
          jt.set(a641, 0);
          console.log(_k(62) + (_1r && _1r.message || _1r));
        } else {
          await Nt((_1n + 1) * 400);
        }
      }
    }
  });
  _e.set(a641, a650);
  return a650;
}
var it = 0;
var ae = 0;
function ne(a713) {
  let a715 = String(a713 && a713.message || a713 || "");
  return a715.indexOf(_k(63)) >= 0 || new RegExp(_k(64), _k(65)).test(a715) || new RegExp(_k(66), _k(65)).test(a715);
}
function R(a720) {
  if (ne(a720)) {
    ae = Date.now();
    it = Math.max(it, Date.now() + 120000);
  }
}
async function st(a726, a727, a728) {
  if (Date.now() < it) {
    return {
      ok: false,
      err: _k(67)
    };
  }
  E(_k(60));
  let a730 = a728 || 2;
  for (let _1t = 0; _1t < a730; _1t++) {
    try {
      return {
        ok: true,
        v: await a726.KV.get(a727, _k(61))
      };
    } catch (_1u) {
      if (ne(_1u)) {
        it = Date.now() + 120000;
        return {
          ok: false,
          err: _1u && _1u.message || String(_1u)
        };
      }
      if (_1t === a730 - 1) {
        return {
          ok: false,
          err: _1u && _1u.message || String(_1u)
        };
      }
      await Nt(300);
    }
  }
}
async function ie(a747, a748, a749, a750) {
  if (Date.now() < it) {
    throw new Error(_k(67));
  }
  E(_k(68));
  let a752 = a750 || 4;
  let a753;
  for (let _1v = 0; _1v < a752; _1v++) {
    try {
      await a747.KV.put(a748, a749);
      it = 0;
      ae = 0;
      return true;
    } catch (_1w) {
      a753 = _1w;
      if (ne(_1w)) {
        ae = Date.now();
        it = Date.now() + 120000;
        throw a753;
      }
      if (_1v < a752 - 1) {
        await Nt((_1v + 1) * 350);
      }
    }
  }
  throw a753;
}
function J(a773) {
  let a775 = String(a773 && a773.message || a773 || "");
  if (a775.indexOf(_k(63)) >= 0 || new RegExp(_k(64), _k(65)).test(a775) || new RegExp(_k(66), _k(65)).test(a775)) {
    return _k(69);
  } else if (a775.indexOf(_k(70)) >= 0) {
    return _k(71);
  } else {
    return _k(72) + a775.slice(0, 90);
  }
}
function Rr(a782, a783, a784) {
  let a786 = _k(73) + a782 + _k(74) + a784;
  let a787 = {
    authorization: _k(75) + a783
  };
  function a788(_1x, _1y) {
    let _1z = new Error(_k(76) + _1y + _k(16) + _1x);
    _1z.status = _1x;
    throw _1z;
  }
  return {
    async get(_20, _21) {
      const _22 = {
        headers: a787
      };
      let _23 = await fetch(a786 + _k(77) + encodeURIComponent(_20), _22);
      if (_23.status === 404) {
        return null;
      }
      if (!_23.ok) {
        a788(_23.status, _k(78));
      }
      let _24 = await _23.text();
      if (_21 === _k(61)) {
        try {
          return JSON.parse(_24);
        } catch {
          return null;
        }
      }
      return _24;
    },
    async put(_25, _26) {
      let _27 = await fetch(a786 + _k(77) + encodeURIComponent(_25), {
        method: _k(79),
        headers: Object.assign({
          [_k(54)]: _k(80)
        }, a787),
        body: String(_26)
      });
      if (!_27.ok) {
        a788(_27.status, _k(81));
      }
    },
    async delete(_28) {
      let _29 = await fetch(a786 + _k(77) + encodeURIComponent(_28), {
        method: _k(82),
        headers: a787
      });
      if (!_29.ok && _29.status !== 404) {
        a788(_29.status, _k(83));
      }
    },
    async list(_2a) {
      let _2b = [];
      let _2c = _2a || {};
      if (_2c.limit) {
        _2b.push(_k(84) + _2c.limit);
      }
      if (_2c.cursor) {
        _2b.push(_k(85) + encodeURIComponent(_2c.cursor));
      }
      if (_2c.prefix) {
        _2b.push(_k(86) + encodeURIComponent(_2c.prefix));
      }
      const _2d = {
        headers: a787
      };
      let _2e = await fetch(a786 + _k(87) + (_2b.length ? _k(88) + _2b.join(_k(89)) : ""), _2d);
      if (!_2e.ok) {
        a788(_2e.status, _k(90));
      }
      let _2f = await _2e.json();
      let _2g = _2f && _2f.result_info || {};
      return {
        keys: (_2f && _2f.result || []).map(function (_2h) {
          const _2i = {
            name: _2h.name
          };
          return _2i;
        }),
        list_complete: !!_2g.list_complete,
        cursor: _2g.cursor || ""
      };
    }
  };
}
function Dr(a884) {
  if (a884.KV) {
    return a884;
  }
  let a886 = a884.REST_KV_TOKEN;
  let a887 = a884.REST_KV_ACC;
  let a888 = a884.REST_KV_NS;
  if (a886 && a887 && a888) {
    try {
      a884.KV = Rr(a887, a886, a888);
    } catch {}
  }
  return a884;
}
var wt = "panel_stats";
var Ir = 100000;
var Nr = 1073741824;
var Or = 100000;
var Se = 1000;
var Ur = 1000;
var L = {
  req: 0,
  reads: 0,
  writes: 0,
  dels: 0
};
var Me = 0;
var ue = false;
var dr = null;
var Za = 0;
var pr = false;
function Hr() {
  L.req++;
}
function E(a893) {
  if (a893 === _k(60)) {
    L.reads++;
  } else if (a893 === _k(68)) {
    L.writes++;
  } else {
    L.dels++;
  }
}
function St(a899) {
  return new Date(a899 || Date.now()).toISOString().slice(0, 10);
}
function Gr(a900) {
  let a902 = a900 || Date.now();
  return Math.max(0, Date.parse(St(a902) + _k(91)) + 86400000 - a902);
}
var Et = null;
var Ja = -600000;
var tn = 0;
async function Vr(a909) {
  let a911 = a909.CF_STATS_TOKEN;
  let a912 = a909.CF_ACCOUNT_ID;
  let a913 = Date.now();
  if (!a911 || !a912) {
    return null;
  }
  if (Et && a913 - Ja < 90000) {
    return Et;
  }
  if (a913 - tn < 60000) {
    return null;
  }
  let a914 = St(a913) + _k(92);
  let a915 = St(a913 - 518400000) + _k(92);
  let a916 = _k(93) + a912 + _k(94) + a914 + _k(95) + a914 + _k(96) + a915 + _k(97);
  let a917 = new AbortController();
  let a918 = setTimeout(function () {
    try {
      a917.abort();
    } catch {}
  }, 8000);
  try {
    const _2j = {
      query: a916
    };
    let _2k = await fetch(_k(98), {
      method: _k(53),
      headers: {
        authorization: _k(75) + a911,
        [_k(54)]: _k(99)
      },
      body: JSON.stringify(_2j),
      signal: a917.signal
    });
    let _2l = await _2k.json();
    if (!_2k.ok || !_2l || !_2l.data || _2l.errors) {
      throw new Error(_k(100));
    }
    let _2m = _2l.data.viewer.accounts && _2l.data.viewer.accounts[0];
    if (!_2m) {
      throw new Error(_k(101));
    }
    let _2n = 0;
    let _2o = 0;
    let _2p = 0;
    let _2q = 0;
    for (let _2u of _2m.req || []) {
      _2n += _2u.sum && _2u.sum.requests || 0;
    }
    for (let _2v of _2m.kv || []) {
      let _2w = _2v.sum && _2v.sum.requests || 0;
      let _2x = _2v.dimensions && _2v.dimensions.actionType;
      if (_2x === _k(102)) {
        _2p += _2w;
      } else if (_2x === _k(103)) {
        _2o += _2w;
      } else {
        _2q += _2w;
      }
    }
    let _2r = {};
    for (let _2y of _2m.hist || []) {
      let _2z = _2y.dimensions && _2y.dimensions.datetimeHour;
      if (!_2z) {
        continue;
      }
      let _30 = String(_2z).slice(0, 10);
      _2r[_30] = (_2r[_30] || 0) + (_2y.sum && _2y.sum.requests || 0);
    }
    let _2s = Object.keys(_2r).sort().slice(-7).map(function (_31) {
      const _32 = {
        d: _31,
        req: _2r[_31]
      };
      return _32;
    });
    const _2t = {
      req: _2n,
      reads: _2o,
      writes: _2p,
      dels: _2q,
      hist: _2s
    };
    Et = _2t;
    Ja = a913;
    return Et;
  } catch {
    tn = a913;
    return null;
  } finally {
    clearTimeout(a918);
  }
}
async function Kr(a984) {
  let a986 = 0;
  let a987 = 0;
  let a988 = 0;
  try {
    let _33;
    for (let _34 = 0; _34 < 5; _34++) {
      const _35 = {
        cursor: _33,
        limit: 500
      };
      let _36 = await a984.KV.list(_35);
      a988++;
      a987 += (_36.keys || []).length;
      for (let _37 of _36.keys || []) {
        try {
          let _38 = await a984.KV.get(_37.name);
          a988++;
          if (_38) {
            a986 += _38.length;
          }
        } catch {}
      }
      if (_36.list_complete || !_36.cursor) {
        break;
      }
      _33 = _36.cursor;
    }
  } catch {
    Te(a988);
    return null;
  }
  Te(a988);
  return {
    bytes: a986,
    keys: a987,
    at: Date.now()
  };
}
function Te(a1007) {
  L.reads += a1007;
}
async function Fr(a1008) {
  if (!a1008.KV) {
    L.req = 0;
    L.reads = 0;
    L.writes = 0;
    L.dels = 0;
    return;
  }
  let a1010 = St();
  E(_k(60));
  let a1011 = null;
  try {
    a1011 = await a1008.KV.get(wt, _k(61));
  } catch {}
  const a1012 = {
    v: 1
  };
  a1012.d = a1010;
  a1012.req = 0;
  a1012.reads = 0;
  a1012.writes = 0;
  a1012.dels = 0;
  a1012.hist = [];
  if (!a1011 || typeof a1011 != _k(104) || Array.isArray(a1011)) {
    a1011 = a1012;
  }
  if (a1011.d !== a1010) {
    let _39 = Array.isArray(a1011.hist) ? a1011.hist.slice() : [];
    for ((a1011.req || 0) > 0 && _39.push({
      d: a1011.d,
      req: a1011.req || 0
    }); _39.length > 7;) {
      _39.shift();
    }
    a1011.d = a1010;
    a1011.req = 0;
    a1011.reads = 0;
    a1011.writes = 0;
    a1011.dels = 0;
    a1011.hist = _39;
  }
  a1011.req = (a1011.req || 0) + L.req;
  a1011.reads = (a1011.reads || 0) + L.reads;
  a1011.writes = (a1011.writes || 0) + L.writes;
  a1011.dels = (a1011.dels || 0) + L.dels;
  L.req = 0;
  L.reads = 0;
  L.writes = 0;
  L.dels = 0;
  Me = Date.now();
  if (!((a1011.writes || 0) >= 850)) {
    try {
      await a1008.KV.put(wt, JSON.stringify(a1011));
      E(_k(68));
    } catch (_3a) {
      R(_3a);
    }
  }
}
function Be(a1043, a1044, a1045) {
  if (a1043.CF_STATS_TOKEN && a1043.CF_ACCOUNT_ID) {
    return;
  }
  let a1047 = L.req + L.reads + L.writes + L.dels;
  if (!a1047 || ue || !a1043.KV) {
    return;
  }
  let a1048 = Date.now();
  if (a1047 < 50 && a1048 - Me < (a1045 || 480000)) {
    return;
  }
  ue = true;
  let a1049 = Fr(a1043).catch(function () {}).then(function () {
    ue = false;
  });
  try {
    a1044.waitUntil(a1049);
  } catch {
    ue = false;
  }
}
async function $r(a1067) {
  let a1069 = Date.now();
  if (dr && a1069 - Za < 15000) {
    return dr;
  }
  let a1070 = St();
  let a1071 = null;
  if (a1067.KV) {
    E(_k(60));
    try {
      a1071 = await a1067.KV.get(wt, _k(61));
    } catch {}
  }
  const a1072 = {
    v: 1,
    d: a1070,
    req: 0,
    reads: 0,
    writes: 0,
    dels: 0,
    hist: []
  };
  if (!a1071 || typeof a1071 != _k(104) || Array.isArray(a1071)) {
    a1071 = a1072;
  }
  let a1073 = false;
  if (a1071.d !== a1070) {
    a1073 = true;
    a1071 = {
      v: 1,
      d: a1070,
      req: 0,
      reads: 0,
      writes: 0,
      dels: 0,
      hist: Array.isArray(a1071.hist) ? a1071.hist : []
    };
  }
  const a1074 = {
    bytes: a1071.kvBytes || 0,
    keys: a1071.kvKeys || 0,
    at: a1071.kvScanAt || 0
  };
  if (a1067.KV && (!a1067.CF_STATS_TOKEN || !a1067.CF_ACCOUNT_ID) && a1069 - (a1071.kvScanAt || 0) > 600000 && !pr) {
    pr = true;
    let _3b = await Kr(a1067);
    pr = false;
    if (_3b) {
      a1074.bytes = _3b.bytes;
      a1074.keys = _3b.keys;
      a1074.at = _3b.at;
      try {
        E(_k(60));
        let _3c = await a1067.KV.get(wt, _k(61));
        let _3d = _3c && typeof _3c == _k(104) && !Array.isArray(_3c) ? _3c : Object.assign({}, a1071);
        _3d.kvBytes = _3b.bytes;
        _3d.kvKeys = _3b.keys;
        _3d.kvScanAt = _3b.at;
        if (Date.now() - ae > 600000) {
          await a1067.KV.put(wt, JSON.stringify(_3d));
          E(_k(68));
        }
      } catch (_3e) {
        R(_3e);
      }
    }
  }
  const a1075 = {
    bytes: a1074.bytes,
    keys: a1074.keys,
    limit: Nr,
    scanAt: a1074.at
  };
  let a1076 = {
    date: a1070,
    requests: {
      used: (a1071.req || 0) + L.req,
      limit: Ir
    },
    kv: a1075,
    ops: {
      reads: (a1071.reads || 0) + L.reads,
      writes: (a1071.writes || 0) + L.writes,
      dels: (a1071.dels || 0) + L.dels,
      readLimit: Or,
      writeLimit: Se,
      delLimit: Ur
    },
    resetInMs: Gr(a1069),
    history: Array.isArray(a1071.hist) ? a1071.hist.slice(-7) : [],
    rollover: a1073,
    version: N,
    live: !!a1067.KV
  };
  let a1077 = await Vr(a1067);
  if (a1077) {
    a1076.requests.used = a1077.req;
    a1076.ops.reads = a1077.reads;
    a1076.ops.writes = a1077.writes;
    a1076.ops.dels = a1077.dels;
    if (a1077.hist && a1077.hist.length) {
      a1076.history = a1077.hist;
    }
    a1076.source = _k(105);
    a1076.kvWriteDead = a1077.writes >= Se;
  } else {
    a1076.source = _k(106);
    a1076.kvWriteDead = a1069 - ae < 1800000;
  }
  dr = a1076;
  Za = a1069;
  return a1076;
}
var xt = new Map();
var Le = 90000;
function Qr(a1114) {
  let a1116 = xt.get(a1114);
  return !!a1116 && !!(Date.now() - a1116 < Le);
}
function Xr(a1121) {
  xt.set(a1121, Date.now());
  if (xt.size > 400) {
    let _3f = Date.now() - Le;
    for (let [_3g, _3h] of xt) {
      if (_3h < _3f) {
        xt.delete(_3g);
      }
    }
  }
}
// شمارنده دقیق افراد متصل (بر پایه توکن‌های بازِ فعلی با حذف آنی هنگام قطع اتصال و تجمیع CGNAT موبایل)
var _localToks = new Map();
var qe = 65000;
function _cleanLocalToks() {
  let now = Date.now();
  for (let [k, v] of _localToks) {
    if (v.exp <= now) _localToks.delete(k);
  }
}
function _countPeopleFromList(entries) {
  let v4 = new Set(),
    v6 = new Set(),
    asnV4 = new Map(),
    asnV6 = new Map(),
    plain = new Set();
  for (let e of entries) {
    let ip = e.ip || "";
    let asn = e.asn || "";
    if (ip.indexOf(_k(107)) === 0) {
      v4.add(ip);
      if (asn) {
        let s = asnV4.get(asn);
        if (!s) {
          s = new Set();
          asnV4.set(asn, s);
        }
        s.add(ip);
      }
    } else if (ip.indexOf(_k(108)) === 0) {
      v6.add(ip);
      if (asn) {
        let s = asnV6.get(asn);
        if (!s) {
          s = new Set();
          asnV6.set(asn, s);
        }
        s.add(ip);
      }
    } else if (ip) {
      plain.add(ip);
    }
  }
  let dualOverlap = 0;
  for (let [asn, s4] of asnV4) {
    let s6 = asnV6.get(asn);
    if (s6) dualOverlap += Math.min(s4.size, s6.size);
  }
  let total = v4.size + v6.size - dualOverlap + plain.size;
  return entries.length > 0 ? Math.max(1, total) : 0;
}
function Wr(u) {}
function Yr(u) {}
function Zr(u) {
  _cleanLocalToks();
  let n = 0;
  for (let v of _localToks.values()) if (v.uuid === u) n++;
  return n;
}
function Jr() {
  _cleanLocalToks();
  let out = {};
  for (let v of _localToks.values()) out[v.uuid] = (out[v.uuid] || 0) + 1;
  return out;
}
function oe(rawIp) {
  if (!rawIp) return "";
  let s = String(rawIp).trim().slice(0, 45);
  if (s.indexOf(_k(19)) < 0) {
    let p = s.split(_k(17));
    if (p.length === 4) {
      let c = parseInt(p[2], 10);
      if (!isNaN(c)) return _k(107) + p[0] + _k(17) + p[1] + _k(17) + (c >> 4);
    }
    return _k(107) + s;
  }
  let parts = s.toLowerCase().split(_k(20));
  let left = parts[0] ? parts[0].split(_k(19)) : [];
  let right = parts.length > 1 && parts[1] ? parts[1].split(_k(19)) : [];
  let pad = Math.max(0, 8 - left.length - right.length);
  let full = left.concat(new Array(pad).fill(_k(21)), right);
  if (full.length === 8) {
    let pfx = full.slice(0, 3).join(_k(19));
    if (pfx) return _k(108) + pfx;
  }
  return _k(108) + s.toLowerCase();
}
function Ae(u, ip) {}
function ta(u) {
  _cleanLocalToks();
  let arr = [];
  for (let v of _localToks.values()) if (v.uuid === u) arr.push(v);
  return _countPeopleFromList(arr);
}
function ea(u, ip) {
  if (!ip) return false;
  let k = ip.indexOf(_k(107)) === 0 || ip.indexOf(_k(108)) === 0 ? ip : oe(ip);
  _cleanLocalToks();
  for (let v of _localToks.values()) if (v.uuid === u && v.ip === k) return true;
  return false;
}
var Kt = null;
function ht(env) {
  try {
    let ns = env && (env.LiveCounter || env.LIVECTR);
    if (ns) {
      Kt ||= ns.idFromName(_k(47));
      return ns.get(Kt);
    }
  } catch {}
  return null;
}
async function ra(env, uuid, maxPersons, ipKey, tmax, asn) {
  Ft = 0;
  fe = null;
  let stub = ht(env);
  if (stub) {
    try {
      let q = _k(109) + encodeURIComponent(uuid) + _k(110) + maxPersons + (ipKey ? _k(111) + encodeURIComponent(ipKey) : "") + (asn ? _k(112) + encodeURIComponent(asn) : "") + _k(113) + (+tmax || 40);
      let j = await (await stub.fetch(q)).json();
      if (j && typeof j.ok === _k(114)) return j.ok && j.token || null;
    } catch {}
  }
  let lim = Math.max(30, Math.min(200, +tmax || 40));
  if (Zr(uuid) >= lim || ipKey && !ea(uuid, ipKey) && ta(uuid) >= maxPersons) return null;
  let ltok = uuid.slice(0, 8) + _k(17) + Date.now().toString(36) + _k(17) + Math.random().toString(36).slice(2, 9);
  _localToks.set(ltok, {
    uuid: uuid,
    ip: ipKey || ltok,
    asn: String(asn || ""),
    exp: Date.now() + qe
  });
  return {
    local: true,
    tok: ltok,
    uuid: uuid
  };
}
async function aa(env, tokObj, ipKey, asn) {
  if (!tokObj) return;
  if (tokObj.local) {
    let r = _localToks.get(tokObj.tok);
    if (r) {
      r.exp = Date.now() + qe;
      if (ipKey) r.ip = ipKey;
      if (asn) r.asn = String(asn);
    }
    return;
  }
  let stub = ht(env);
  if (stub) {
    try {
      await stub.fetch(_k(115) + encodeURIComponent(tokObj) + (ipKey ? _k(111) + encodeURIComponent(ipKey) : "") + (asn ? _k(112) + encodeURIComponent(asn) : ""));
    } catch {}
  }
}
async function na(env, tokObj) {
  if (!tokObj) return;
  Ft = 0;
  fe = null;
  if (tokObj.local) {
    _localToks.delete(tokObj.tok);
    return;
  }
  let stub = ht(env);
  if (stub) {
    try {
      await stub.fetch(_k(116) + encodeURIComponent(tokObj));
      return;
    } catch {}
  }
}
var Ft = 0;
var fe = null;
async function Mt(env) {
  let stub = ht(env);
  if (stub) {
    let now = Date.now();
    if (fe && now - Ft < 1000) return fe;
    try {
      let j = await (await stub.fetch(_k(117))).json();
      if (j && typeof j === _k(104) && j.c && j.p) {
        fe = j;
        Ft = now;
        return j;
      }
    } catch {}
  }
  _cleanLocalToks();
  let c = {},
    byU = new Map();
  for (let v of _localToks.values()) {
    c[v.uuid] = (c[v.uuid] || 0) + 1;
    let arr = byU.get(v.uuid);
    if (!arr) {
      arr = [];
      byU.set(v.uuid, arr);
    }
    arr.push(v);
  }
  let p = {};
  for (let [u, arr] of byU) p[u] = _countPeopleFromList(arr);
  return {
    c: c,
    p: p
  };
}
/* ماژول پروکسی تلگرام (MTProto) در نسخه GOD حذف شده است — pa و rt نگه داشته شدند */
function pa(a1627) {
  let a1629 = String(a1627 ?? "");
  a1629 = a1629.replace(new RegExp(_k(134), _k(47)), "");
  a1629 = a1629.replace(new RegExp(_k(135), _k(47)), function (_53) {
    return String.fromCharCode(_53.charCodeAt(0) - 1776 + 48);
  });
  a1629 = a1629.replace(new RegExp(_k(136), _k(47)), function (_54) {
    return String.fromCharCode(_54.charCodeAt(0) - 1632 + 48);
  });
  a1629 = a1629.replace(new RegExp(_k(137), _k(47)), _k(19));
  a1629 = a1629.replace(new RegExp(_k(138), _k(47)), "");
  return a1629;
}
async function rt(a1642, a1643, a1644) {
  try {
    let _55 = await fetch(_k(139) + a1642 + _k(140) + a1643, {
      method: _k(53),
      headers: {
        [_k(54)]: _k(99)
      },
      body: JSON.stringify(a1644 || {})
    });
    let _56 = await _55.json().catch(function () {
      return {};
    });
    return {
      ok: _55.ok && _56.ok === true,
      result: _56.result,
      error: _56.description || _k(141) + _55.status
    };
  } catch (_57) {
    const _58 = {
      ok: false,
      error: _57 && _57.message || _k(142)
    };
    return _58;
  }
}
function Z(a1678) {
  return String(a1678 ?? "").replace(new RegExp(_k(89), _k(47)), _k(143)).replace(new RegExp(_k(144), _k(47)), _k(145)).replace(new RegExp(_k(146), _k(47)), _k(147));
}
function Re(a1682, a1683) {
  if (a1682) {
    if (a1682.enabled === false) {
      return _k(148);
    } else if (a1682.expiry && Date.now() >= a1682.expiry) {
      return _k(149);
    } else if (Array.isArray(a1682.ports) && a1682.ports.length && a1683 !== undefined && a1682.ports.indexOf(a1683) < 0) {
      return _k(150) + a1683 + _k(151);
    } else {
      return null;
    }
  } else {
    return _k(152);
  }
}
async function ua(a1697, a1698, a1699, a1700) {
  let a1702;
  let a1703;
  try {
    a1702 = await ce(a1700);
    a1703 = await I(a1700);
  } catch {
    try {
      a1698.close(1011);
    } catch {}
    return;
  }
  try {
    a1698.accept();
  } catch {}
  let a1704 = function (_59) {
    console.log(_k(153) + _59);
  };
  let a1705 = function (_5a, _5b) {
    a1704(_k(154) + _5b);
    try {
      a1698.close(_5a, _5b);
    } catch {}
  };
  let a1706 = Cr(a1698, a1699).getReader();
  let a1707 = new Uint8Array(0);
  try {
    let _5c = null;
    let _5d = true;
    while (true) {
      if (!_5d) {
        let _5p = await a1706.read();
        if (_5p.done) {
          try {
            a1698.close(1000);
          } catch {}
          return;
        }
        a1707 = vr(a1707, _5p.value);
      }
      _5d = false;
      try {
        _5c = _r(a1707);
      } catch (_5q) {
        a1704(_k(155) + _5q.message);
        try {
          a1698.close(1007, _k(156));
        } catch {}
        return;
      }
      if (!_5c.need) {
        break;
      }
      if (a1707.length > 8192) {
        a1705(1007, _k(157));
        return;
      }
    }
    if (!_5c || !_5c.uuid) {
      a1705(1007, _k(158));
      return;
    }
    let _5e;
    try {
      _5e = new URL(a1697.url);
    } catch {
      _5e = null;
    }
    let _5f = _5e ? +_5e.port || (_5e.protocol === _k(159) ? 443 : 80) : 443;
    let _5g = a1702;
    if (_5e) {
      let _5r = Y(_5e.searchParams.get(_k(160)) || "").slice(0, 100);
      if (_5r) {
        _5g = Object.assign({}, a1702, {
          [_k(39)]: [_5r].concat(a1702[_k(39)])
        });
      }
    }
    let _5h = a1703.users.find(function (_5s) {
      return _5s.uuid === _5c.uuid;
    });
    let _5i = Re(_5h, _5f);
    if (!_5i || !Qr(_5c.uuid)) {
      if (_5i) {
        let _5t = (await I(a1700, true)).users.find(function (_5u) {
          return _5u.uuid === _5c.uuid;
        });
        if (Re(_5t, _5f)) {
          Xr(_5c.uuid);
        } else {
          _5h = _5t;
          _5i = null;
        }
      }
    }
    if (_5i) {
      a1704(_k(154) + _5i + (_5i === _k(152) ? _k(16) + _5c.uuid : _k(161) + (_5h && _5h.name) + _k(36)));
      try {
        a1698.close(1008, _k(162));
      } catch {}
      return;
    }
    let _5j = _5h.quota || 0;
    if (_5j > 0) {
      let _5v = await nt(a1700, _5h.uuid);
      if (_5v.up + _5v.down >= _5j) {
        let _5w = (await I(a1700, true)).users.find(function (_5y) {
          return _5y.uuid === _5h.uuid;
        });
        let _5x = _5w && _5w.quota || 0;
        if (!_5w || _5x > 0 && (_5v = await nt(a1700, _5h.uuid)).up + _5v.down >= _5x) {
          a1705(1008, _k(163) + _5h.name);
          return;
        }
        _5h.quota = _5x;
      }
    }
    if (_5h && _5h.holdMs > 0) {
      try { await holdActivate(a1700, _5h.uuid); } catch (a1706h) {}
    }
    let _5k = a1707.slice(_5c.headerLen);
    if (_5c.cmd === 3) {
      a1705(1008, _k(164));
      return;
    }
    if (_5c.cmd === 2 && _5c.port !== 53) {
      a1705(1008, _k(165));
      return;
    }
    let _5l = _5h.maxConn || 10;
    let _5m = (a1697.headers.get(_k(166)) || a1697.headers.get(_k(167)) || "").slice(0, 45);
    let _5n = oe(_5m);
    let _5asn = String(a1697 && a1697.cf && a1697.cf.asn || "");
    let _5o = await ra(a1700, _5c.uuid, _5l, _5n, Math.max(30, Math.min(200, _5l * 5)), _5asn);
    if (!_5o) {
      a1705(1008, _k(168) + _5l + _k(169) + _5h.name);
      return;
    }
    let _5hb = setInterval(function () {
      aa(a1700, _5o, _5n, _5asn);
    }, 25000);
    try {
      const _5z = {
        n: _5k.length
      };
      let _60 = Br(_5h.uuid, _5h.speed);
      let _61 = {
        n: 0
      };
      qt(_5h.uuid, _5k.length, 0);
      let _62 = Date.now();
      let _63 = async function () {
        if (Date.now() - _62 < 30000) {
          return true;
        }
        _62 = Date.now();
        aa(a1700, _5o, _5n, _5asn);
        if (_5j > 0) {
          let _68 = await nt(a1700, _5h.uuid);
          let _69 = _68.up + _68.down;
          await At(a1700, _5h.uuid, _69 >= _5j);
          if (_69 >= _5j) {
            return false;
          }
        } else {
          await At(a1700, _5h.uuid);
        }
        return !_5h.expiry || !(Date.now() >= _5h.expiry);
      };
      if (_5c.cmd === 2) {
        await Tr(a1698, a1706, _5k, function (_6a, _6b) {
          if (_6a || _6b) {
            qt(_5h.uuid, _6a, _6b);
          }
        });
        await At(a1700, _5h.uuid);
        return;
      }
      let _64;
      try {
        _64 = await Sr(_5c.address, _5c.port, _5g, a1704);
      } catch (_6c) {
        a1704(_6c.message || String(_6c));
        try {
          a1698.close(1011, _k(170));
        } catch {}
        return;
      }
      a1698.send(new Uint8Array([0, 0]));
      let _65 = _64.writable.getWriter();
      let _66 = async function () {
        try {
          if (_5k.length) {
            await _65.write(_5k);
          }
        } catch {}
        try {
          while (true) {
            let _6d = await a1706.read();
            if (_6d.done) {
              break;
            }
            if (_6d.value && _6d.value.length) {
              qt(_5h.uuid, _6d.value.length, 0);
              _5z.n += _6d.value.length;
              await _60(_6d.value.length);
              await _65.write(_6d.value);
            }
          }
        } catch {}
        try {
          await _65.close();
        } catch {}
      }();
      let _67 = async function () {
        let _6e = _64.readable.getReader();
        try {
          while (true) {
            let _6f = await _6e.read();
            if (_6f.done) {
              break;
            }
            if (_6f.value && _6f.value.length) {
              qt(_5h.uuid, 0, _6f.value.length);
              _61.n += _6f.value.length;
              await _60(_6f.value.length);
              a1698.send(_6f.value);
            }
            if (!(await _63())) {
              a1704(_k(171) + _5h.name + _k(36));
              break;
            }
          }
        } catch {}
        try {
          a1698.close();
        } catch {}
        try {
          _64.close();
        } catch {}
      }();
      await Promise.allSettled([_66, _67]);
      await At(a1700, _5h.uuid);
      a1704(_k(172) + _5h.name + _k(173) + xe(_5z.n) + _k(174) + xe(_61.n));
    } finally {
      clearInterval(_5hb);
      try {
        await na(a1700, _5o);
      } catch {}
    }
  } catch (_6g) {
    a1704(_k(175) + (_6g && _6g.message || _6g));
    try {
      a1698.close(1011);
    } catch {}
  }
}
function De(a2464, a2465, a2466) {
  let a2468 = a2464.headers.get("sec-websocket-protocol") || "";
  let a2469 = new Uint8Array(0);
  if (a2468) {
    try {
      let a2473 = a2468.split(_k(133))[0].trim();
      if (a2473) {
        a2469 = mr(a2473);
      }
    } catch {}
  }
  let a2470 = new WebSocketPair();
  a2466.waitUntil(ua(a2464, a2470[1], a2469, a2465).catch(function () {}));
  return new Response(null, {
    status: 101,
    webSocket: a2470[0]
  });
}
var G = "data:image/webp;base64," + GOD_AVATAR;
var Ie = `<!doctype html>
<html dir="rtl" lang="fa">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#050b18">
<title>GOD — پنل مدیریت</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css">
<link rel="icon" href="${G}">
<style>
*{box-sizing:border-box;margin:0;padding:0}
:root{
  --g:214,176,62; --p:139,92,246;
  --bg0:#06040c; --bg1:#0b0716; --card:rgba(22,15,40,.78); --card2:rgba(14,9,28,.92);
  --line:rgba(139,92,246,.24); --line2:rgba(214,176,62,.40);
  --blue:#d6b03e; --cyan:#a78bfa; --txt:#f3eefc; --mut:#a89ec6; --mut2:#6f6590;
  --ok:#2fd98a; --warn:#ffb020; --bad:#ff5470; --rad:16px;
  --glow:0 0 24px rgba(139,92,246,.28); --accLt:#fbeeb8; --accHi:#f5dc8a;
  --accGrad:linear-gradient(135deg,#c79b2d,#f6dc82); --accGrad2:linear-gradient(90deg,#7c3aed,#d6b03e);
  --numGrad:linear-gradient(135deg,#f9e9a8,#d6b03e); --accTextGrad:linear-gradient(135deg,#fff6d6,#f5dc8a 45%,#c4a1ff);
  --cardGrad:linear-gradient(160deg,rgba(32,21,58,.9),rgba(12,8,24,.95));
  --sideGrad:linear-gradient(180deg,rgba(20,13,38,.97),rgba(8,5,16,.99));
  --ringGrad:linear-gradient(135deg,rgba(139,92,246,.55),rgba(139,92,246,0) 40%,rgba(214,176,62,.45) 85%);
  --conic:conic-gradient(from 0deg,#7c3aed,#f5dc8a,#a855f7,#7c3aed);
  --orbA:#2a1550; --orbB:#2a1550; --orbC:#2a1550; --star:#d6b03e;
}
html[data-skin="gold"]:root{
  --g:212,175,55; --p:150,140,120;
  --bg0:#08080b; --bg1:#0e0e12; --card:rgba(20,20,26,.80); --card2:rgba(12,12,16,.92);
  --line:rgba(255,255,255,.09); --line2:rgba(212,175,55,.40);
  --blue:#d4af37; --cyan:#f2d675; --txt:#f5f1e6; --mut:#a8a396; --mut2:#6e6a60;
  --glow:0 0 24px rgba(212,175,55,.22); --accLt:#fbeeb8; --accHi:#f2d675;
  --accGrad:linear-gradient(135deg,#c79b2d,#f6dc82); --accGrad2:linear-gradient(90deg,#b8932b,#f2d675);
  --numGrad:linear-gradient(135deg,#f9e9a8,#d4af37); --accTextGrad:linear-gradient(135deg,#fff6d6,#f2d675 60%,#d4af37);
  --cardGrad:linear-gradient(160deg,rgba(26,26,32,.92),rgba(12,12,16,.95));
  --sideGrad:linear-gradient(180deg,rgba(16,16,20,.98),rgba(8,8,11,.99));
  --ringGrad:linear-gradient(135deg,rgba(212,175,55,.55),rgba(212,175,55,0) 45%,rgba(212,175,55,.35) 90%);
  --conic:conic-gradient(from 0deg,#d4af37,#f6dc82,#8a6d1c,#d4af37);
}
html,body{height:100%}
body{font-family:Vazirmatn,'Segoe UI',Tahoma,sans-serif;background:var(--bg0);color:var(--txt);overflow-x:hidden}
body::before{content:'';position:fixed;inset:0;z-index:-2;background:
 radial-gradient(1000px 500px at 85% -10%,color-mix(in srgb,var(--blue) 20%,transparent),transparent 60%),
 radial-gradient(800px 420px at -10% 110%,color-mix(in srgb,var(--cyan) 14%,transparent),transparent 60%),
 linear-gradient(180deg,var(--bg0),var(--bg1))}
body::after{content:'';position:fixed;inset:0;z-index:-1;opacity:.5;pointer-events:none;
 background-image:radial-gradient(color-mix(in srgb,var(--blue) 10%,transparent) 1px,transparent 1px);background-size:26px 26px}
a{color:var(--cyan);text-decoration:none}
.hide{display:none!important}
::-webkit-scrollbar{width:9px;height:9px}::-webkit-scrollbar-thumb{background:color-mix(in srgb,var(--blue) 42%,#050a18);border-radius:9px}
input,textarea,select{font-family:inherit;background:rgba(5,10,24,.8);border:1px solid var(--line);color:var(--txt);border-radius:11px;padding:10px 13px;font-size:14px;outline:none;transition:border .2s,box-shadow .2s;width:100%}
input:focus,textarea:focus,select:focus{border-color:var(--blue);box-shadow:0 0 0 3px color-mix(in srgb,var(--blue) 18%,transparent)}
label{font-size:12.5px;color:var(--mut);display:block;margin:0 0 6px}
img.av{object-fit:cover;object-position:center;display:block}

/* ---------- آیکون‌های SVG (جایگزین ایموجی) ---------- */
.icn{width:1.05em;height:1.05em;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex-shrink:0;vertical-align:-0.18em}
.btn .icn{width:16px;height:16px}
.btn.icon .icn{width:15px;height:15px}
.eye{position:absolute;left:8px;top:50%;transform:translateY(-50%);background:transparent;border:none;cursor:pointer;color:var(--mut);padding:7px;display:flex;border-radius:8px}
.eye:hover{color:var(--accLt);background:color-mix(in srgb,var(--blue) 10%,transparent)}
.eye .icn{width:17px;height:17px}

.btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;border:none;cursor:pointer;border-radius:12px;
 padding:11px 20px;font-size:14px;font-weight:700;font-family:inherit;color:#fff;
 background:var(--accGrad);box-shadow:var(--glow);transition:transform .15s,filter .2s,box-shadow .2s}
.btn:hover{filter:brightness(1.13);transform:translateY(-1px)}
.btn:active{transform:translateY(0)}
.btn.ghost{background:color-mix(in srgb,var(--blue) 10%,transparent);border:1px solid var(--line2);box-shadow:none;color:var(--accLt)}
.btn.danger{background:linear-gradient(135deg,#e11d48,#f43f5e);box-shadow:0 0 18px rgba(244,63,94,.3)}
.btn.sm{padding:6px 12px;font-size:12.5px;border-radius:9px}
.btn.icon{padding:6px 10px;font-size:13px;border-radius:9px}
.chip{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;padding:4px 11px;border-radius:99px;border:1px solid var(--line2);color:var(--mut)}
.chip.on{color:var(--ok);border-color:rgba(47,217,138,.4)}
.chip.off{color:var(--bad);border-color:rgba(255,84,112,.4)}
.chip .dot{width:7px;height:7px;border-radius:99px;background:currentColor;box-shadow:0 0 8px currentColor}

/* ---------- صفحه ورود ---------- */
.scene{min-height:100vh;display:flex;align-items:center;justify-content:center;perspective:1200px;padding:22px;position:relative;overflow:hidden}
.card3d{width:408px;max-width:96vw;border-radius:26px;padding:40px 34px 30px;background:var(--cardGrad);
 border:1px solid var(--line2);box-shadow:0 34px 90px rgba(2,6,18,.8),0 0 46px color-mix(in srgb,var(--blue) 22%,transparent),inset 0 1px 0 rgba(150,190,255,.14);
 transform-style:preserve-3d;transition:transform .18s ease-out;position:relative;text-align:center}
.card3d::before{content:'';position:absolute;inset:-1px;border-radius:27px;padding:1px;pointer-events:none;
 background:var(--ringGrad);
 -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
/* ---------- لوگو و هاله چرخان ---------- */
.halo{width:118px;height:118px;margin:0 auto 16px;position:relative;display:grid;place-items:center;transform-style:preserve-3d;animation:logofloat 5.6s ease-in-out infinite}
.halo img{width:100%;height:100%;object-fit:cover;object-position:center;border-radius:50%;display:block;position:relative;z-index:2;box-shadow:0 0 34px color-mix(in srgb,var(--blue) 55%,transparent)}
.halo::before{content:'';position:absolute;inset:-7px;border-radius:50%;border:2px solid transparent;
 background:var(--conic) border-box;
 -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;
 animation:spin 5.5s linear infinite;filter:drop-shadow(0 0 10px color-mix(in srgb,var(--blue) 60%,transparent))}
.halo::after{content:'';position:absolute;inset:-20px;border-radius:50%;z-index:0;pointer-events:none;
 background:radial-gradient(circle,color-mix(in srgb,var(--blue) 22%,transparent),transparent 68%);animation:pulse 3.4s ease-in-out infinite}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes logofloat{0%,100%{transform:translateZ(46px) rotateY(-9deg) rotateX(5deg) translateY(0)}50%{transform:translateZ(46px) rotateY(9deg) rotateX(-5deg) translateY(-9px)}}
@keyframes pulse{0%,100%{opacity:.55;transform:scale(1)}50%{opacity:1;transform:scale(1.1)}}
.brand{font-size:34px;font-weight:900;letter-spacing:5px;transform:translateZ(34px);
 background:var(--accTextGrad);-webkit-background-clip:text;background-clip:text;color:transparent;
 text-shadow:0 0 34px color-mix(in srgb,var(--blue) 35%,transparent)}
.brand-sub{font-size:12.5px;color:var(--mut);margin:7px 0 26px;transform:translateZ(24px)}
.field{transform:translateZ(20px);margin-bottom:15px;text-align:right}
.pwrap-lg{position:relative;transform:translateZ(20px)}
.pwrap-lg input{padding-left:46px}
.card3d .btn{width:100%;padding:13px;font-size:15.5px;transform:translateZ(28px)}
.err{color:var(--bad);font-size:12.5px;min-height:17px;margin-top:9px}
.lg-chips{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:13px;transform:translateZ(16px)}
.lg-note{font-size:11px;color:var(--mut2);margin-top:11px;line-height:1.9;transform:translateZ(10px);display:flex;align-items:flex-start;gap:7px;text-align:right}
.lg-note .icn{width:15px;height:15px;margin-top:3px;flex-shrink:0;color:var(--accHi)}
.auth-foot{margin-top:22px;display:flex;align-items:center;justify-content:center;gap:9px;font-size:12px;color:var(--mut2);transform:translateZ(14px)}
.auth-foot img{width:17px;height:17px;object-fit:cover;border-radius:50%;opacity:.9}
.ver-chip{display:inline-block;font-size:10.5px;padding:2.5px 9px;border:1px solid var(--line2);border-radius:99px;color:var(--accHi);margin-top:14px;transform:translateZ(12px)}
.shine{position:absolute;top:0;left:-60%;width:45%;height:100%;transform:skewX(-18deg);
 background:linear-gradient(90deg,transparent,rgba(255,255,255,.07),transparent);animation:shine 5.2s ease-in-out infinite}
@keyframes shine{0%{left:-60%}55%,100%{left:130%}}

/* ---------- چیدمان پنل ---------- */
.app{display:flex;min-height:100vh}
aside{width:236px;flex-shrink:0;position:sticky;top:0;height:100vh;padding:20px 14px;display:flex;flex-direction:column;gap:5px;
 background:var(--sideGrad);border-left:1px solid var(--line);backdrop-filter:blur(12px)}
.side-brand{display:flex;align-items:center;gap:11px;padding:6px 8px 18px}
.side-brand img{width:46px;height:46px;object-fit:cover;border-radius:50%;box-shadow:0 0 20px color-mix(in srgb,var(--blue) 50%,transparent)}
.side-brand .nm{font-size:21px;font-weight:900;letter-spacing:2.5px;background:var(--accTextGrad);-webkit-background-clip:text;background-clip:text;color:transparent}
.side-brand .tg{font-size:10.5px;color:var(--mut2)}
.nav{display:flex;flex-direction:column;gap:4px}
.nav button{display:flex;align-items:center;gap:11px;padding:11.5px 13px;border:none;border-radius:12px;background:transparent;color:var(--mut);
 font-family:inherit;font-size:14px;font-weight:600;cursor:pointer;text-align:right;transition:background .18s,color .18s;position:relative}
.nav button svg{width:19px;height:19px;flex-shrink:0}
.nav button:hover{background:color-mix(in srgb,var(--blue) 9%,transparent);color:var(--accLt)}
.nav button.act{background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 28%,transparent),color-mix(in srgb,var(--cyan) 16%,transparent));color:#fff;box-shadow:inset 0 0 0 1px var(--line2),0 0 18px color-mix(in srgb,var(--blue) 16%,transparent)}
.nav .cnt{margin-right:auto;background:color-mix(in srgb,var(--blue) 20%,transparent);border:1px solid var(--line2);color:var(--accLt);font-size:10.5px;border-radius:99px;padding:1px 8px}
.side-foot{margin-top:auto;padding:13px 9px 4px;border-top:1px solid var(--line);font-size:11.5px;color:var(--mut2);display:flex;flex-direction:column;gap:7px}
.side-foot a{display:inline-flex;align-items:center;gap:6px}
main{flex:1;padding:22px 26px 40px;min-width:0}
.topbar{display:flex;align-items:center;gap:13px;margin-bottom:20px}
.topbar h1{font-size:20px;font-weight:800}
.topbar .sp{flex:1}
section.sec{display:none;animation:fadein .28s ease}
section.sec.act{display:block}
@keyframes fadein{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:none}}
.grid{display:grid;gap:14px}
.g-stats{grid-template-columns:repeat(auto-fit,minmax(168px,1fr))}
.g2{grid-template-columns:1.15fr .95fr}
.card{background:var(--card);border:1px solid var(--line);border-radius:var(--rad);padding:19px;backdrop-filter:blur(10px)}
.panel-card{background:var(--card);border:1px solid var(--line);border-radius:var(--rad);padding:22px;backdrop-filter:blur(10px)}
.panel-card h2{font-size:15.5px;font-weight:800;margin-bottom:15px;display:flex;align-items:center;gap:9px}
.panel-card h2 .ln{flex:1;height:1px;background:linear-gradient(90deg,var(--line2),transparent)}
.panel-card h2 .hic{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 32%,transparent),color-mix(in srgb,var(--cyan) 14%,transparent));border:1px solid var(--line2);color:var(--accLt);flex-shrink:0}
.panel-card h2 .hic .icn{width:16px;height:16px}

/* ---------- کارت‌ها و آمار ---------- */
.t3d{transform-style:preserve-3d;transition:transform .18s ease-out,box-shadow .25s;will-change:transform;position:relative;overflow:hidden}
.t3d:hover{box-shadow:0 18px 44px rgba(2,6,18,.5),0 0 30px color-mix(in srgb,var(--blue) 16%,transparent)}
.stat{position:relative}
.stat .stat-top{display:flex;align-items:center;gap:10px}
.stat .lbl{font-size:12.5px;color:var(--mut);display:flex;align-items:center;gap:8px}
.sic{width:37px;height:37px;border-radius:11px;display:grid;place-items:center;color:var(--accLt);flex-shrink:0;
 background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 34%,transparent),color-mix(in srgb,var(--cyan) 15%,transparent));border:1px solid var(--line2);
 box-shadow:0 8px 22px color-mix(in srgb,var(--blue) 22%,transparent),inset 0 1px 0 rgba(255,255,255,.14);transform:translateZ(24px)}
.sic .icn{width:18px;height:18px}
.stat .val{font-size:24px;font-weight:900;margin-top:10px;letter-spacing:.3px;transform:translateZ(14px)}
.stat .sub{font-size:11px;color:var(--mut2);margin-top:4px;transform:translateZ(8px)}
.stat.hl .val{background:var(--numGrad);-webkit-background-clip:text;background-clip:text;color:transparent}
.stat::after{content:'';position:absolute;top:0;left:-70%;width:45%;height:100%;transform:skewX(-18deg);pointer-events:none;
 background:linear-gradient(90deg,transparent,rgba(255,255,255,.05),transparent);animation:shine 6.5s ease-in-out infinite}
.stat:nth-child(2n)::after{animation-delay:-3s}
@media (hover:none){
 .stat{animation:cardfloat 6s ease-in-out infinite}
 .stat:nth-child(2n){animation-delay:-2s}.stat:nth-child(3n){animation-delay:-4s}
}
@keyframes cardfloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}

/* ---------- هیرو داشبورد ---------- */
.hero3d{perspective:1100px}
.hero-in{display:flex;align-items:center;gap:17px;padding:19px 21px;transform-style:preserve-3d;animation:herofloat 7s ease-in-out infinite}
@keyframes herofloat{0%,100%{transform:rotateX(1.3deg) rotateY(-1.7deg)}50%{transform:rotateX(-1.1deg) rotateY(1.9deg) translateY(-3px)}}
.hero-logo{width:66px;height:66px;border-radius:50%;padding:2.5px;flex-shrink:0;transform:translateZ(30px);
 background:var(--conic);box-shadow:0 12px 32px color-mix(in srgb,var(--blue) 40%,transparent)}
.hero-logo img{width:100%;height:100%;object-fit:cover;border-radius:50%;display:block}
.hero-t1{font-size:16.5px;font-weight:800}
.hero-t1 b{color:var(--accHi)}
.hero-t2{font-size:12px;color:var(--mut);margin-top:4px}
.hero-chips{display:flex;gap:7px;flex-wrap:wrap;margin-top:10px}
/* بیشترین مصرف */
.tu{margin-bottom:12px}
.tu:last-child{margin-bottom:2px}
.tu-h{display:flex;align-items:center;justify-content:space-between;font-size:12.5px;margin-bottom:5px;gap:9px}
.tu-n{font-weight:800;color:var(--txt);display:flex;align-items:center;gap:7px}
.tu-n .rk{width:19px;height:19px;border-radius:7px;display:grid;place-items:center;font-size:10px;font-weight:800;color:var(--accLt);background:color-mix(in srgb,var(--blue) 16%,transparent);border:1px solid var(--line2)}
.tu-v{font-size:11.5px;color:var(--mut);white-space:nowrap}
/* وضعیت سیستم */
.sysrow{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9.5px 2px;border-bottom:1px dashed color-mix(in srgb,var(--blue) 14%,transparent);font-size:12.5px}
.sysrow:last-child{border-bottom:none}
.sysrow .k{color:var(--mut);display:flex;align-items:center;gap:8px}
.sysrow .k .icn{width:15px;height:15px;color:var(--accHi)}
.sysrow .v{font-weight:700;color:var(--accLt);display:flex;align-items:center;gap:6px;direction:ltr}
.stt{display:inline-flex;align-items:center;gap:5px;font-size:11px;padding:3px 10px;border-radius:99px}
.stt.on{color:var(--ok);background:rgba(47,217,138,.1)}
.stt.off{color:var(--bad);background:rgba(255,84,112,.1)}
.stt.exp{color:var(--warn);background:rgba(255,176,32,.1)}
.stt.ok{color:#34d399;background:rgba(52,211,153,.1)}
.stt.warn{color:#fbbf24;background:rgba(251,191,36,.1)}
.stt.bad{color:#f43f5e;background:rgba(244,63,94,.1)}

/* ---------- سهمیه‌های کلادفلر (پلن رایگان) ---------- */
.qgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(218px,1fr));gap:11px}
.qitem{border:1px solid var(--line);border-radius:14px;padding:13px 14px 12px;background:linear-gradient(160deg,rgba(6,11,26,.55),rgba(4,9,22,.4));position:relative;overflow:hidden}
.qitem::after{content:'';position:absolute;top:0;left:-70%;width:45%;height:100%;transform:skewX(-18deg);pointer-events:none;background:linear-gradient(90deg,transparent,rgba(255,255,255,.045),transparent);animation:shine 7.5s ease-in-out infinite}
.qitem:nth-child(2n)::after{animation-delay:-2.6s}
.qitem:nth-child(3n)::after{animation-delay:-4.4s}
.qh{display:flex;align-items:center;gap:8px;font-size:12.5px}
.qh .icn{width:16px;height:16px;color:var(--accHi)}
.qh .qn{font-weight:800;color:var(--txt)}
.qv{margin-right:auto;font-size:10.5px;color:var(--mut);direction:ltr;white-space:nowrap}
.qbar{height:9px;border-radius:99px;background:color-mix(in srgb,var(--blue) 12%,transparent);overflow:hidden;position:relative;margin:9px 0 8px}
.qbar i{display:block;height:100%;border-radius:99px;width:0;transition:width .9s cubic-bezier(.22,1,.36,1);position:relative;overflow:hidden}
.qbar i::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(255,255,255,.38),transparent);transform:translateX(-110%);animation:qshine 2.8s ease-in-out infinite}
@keyframes qshine{0%{transform:translateX(-110%)}55%,100%{transform:translateX(110%)}}
.qbar i.ok{background:linear-gradient(90deg,#059669,#34d399);box-shadow:0 0 10px rgba(52,211,153,.4)}
.qbar i.warn{background:linear-gradient(90deg,#d97706,#fbbf24);box-shadow:0 0 10px rgba(251,191,36,.4)}
.qbar i.bad{background:linear-gradient(90deg,#e11d48,#f43f5e);box-shadow:0 0 10px rgba(244,63,94,.45)}
.qfoot{display:flex;align-items:center;justify-content:space-between;gap:8px}
.qpct{font-size:11px;font-weight:800;direction:ltr}
.qpct.ok{color:#34d399}.qpct.warn{color:#fbbf24}.qpct.bad{color:#f43f5e}
.qsub{font-size:10.5px;color:var(--mut2);margin-top:7px;line-height:1.7}
.qst{font-size:10px;padding:2.5px 9px;border-radius:99px;display:inline-flex;align-items:center;gap:5px;white-space:nowrap}
.qst::before{content:'';width:6px;height:6px;border-radius:99px;background:currentColor;box-shadow:0 0 7px currentColor}
.qst.ok{color:#34d399;background:rgba(52,211,153,.1)}
.qst.warn{color:#fbbf24;background:rgba(251,191,36,.1)}
.qst.bad{color:#f43f5e;background:rgba(244,63,94,.1)}
.qhist{display:flex;align-items:flex-end;gap:5px;height:52px;margin-top:7px}
.qhist .hb{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;min-width:0;height:100%;justify-content:flex-end}
.qhist .hb i{display:block;width:100%;max-width:30px;border-radius:5px 5px 2px 2px;background:linear-gradient(180deg,var(--accHi),color-mix(in srgb,var(--blue) 70%,transparent));min-height:3px;opacity:.85;transition:height .7s cubic-bezier(.22,1,.36,1)}
.qhist .hb.today i{box-shadow:0 0 9px color-mix(in srgb,var(--cyan) 45%,transparent);opacity:1}
.qhist .hb span{font-size:8.5px;color:var(--mut2);white-space:nowrap}
.qmeta{display:flex;align-items:center;gap:6px 16px;flex-wrap:wrap;margin-top:13px;padding-top:12px;border-top:1px dashed color-mix(in srgb,var(--blue) 16%,transparent);font-size:11.5px;color:var(--mut)}
.qmeta .icn{width:14px;height:14px;color:var(--accHi);vertical-align:-2px}
.qmeta b{color:var(--accLt);font-weight:800}
.livchip{font-size:9.5px;padding:2px 9px;border-radius:99px;border:1px solid rgba(47,217,138,.4);color:var(--ok);background:rgba(47,217,138,.08);font-weight:700;display:inline-flex;align-items:center;gap:5px}
.livchip::before{content:'';width:6px;height:6px;border-radius:99px;background:currentColor;box-shadow:0 0 7px currentColor;animation:tw 2.2s ease-in-out infinite}
.qbanner{display:none;margin-top:13px;padding:11px 14px;border-radius:12px;border:1px solid rgba(255,99,99,.35);background:linear-gradient(135deg,rgba(255,99,99,.13),rgba(255,140,60,.06));font-size:12px;line-height:2;color:#ffb9b9;align-items:flex-start;gap:9px}
.qbanner b{color:#ff8f8f;font-weight:800}
.qbanner .icn{width:16px;height:16px;color:#ff8f8f;flex:none;margin-top:5px}
.qbanner .qb-cd{font-variant-numeric:tabular-nums;letter-spacing:.5px}
.qbanner.ok{border-color:rgba(47,217,138,.3);background:linear-gradient(135deg,rgba(47,217,138,.1),rgba(47,217,138,.04));color:#9fe8c4}
.qbanner.ok b,.qbanner.ok .icn{color:var(--ok)}
.frow{display:grid;gap:13px;margin-bottom:13px}
.f3{grid-template-columns:1fr 1fr 1fr}.f2{grid-template-columns:1fr 1fr}
.tblwrap{overflow-x:auto;border:1px solid var(--line);border-radius:14px}
table{width:100%;border-collapse:collapse;font-size:13px;min-width:820px}
th{background:rgba(10,19,42,.95);color:#9db7ea;font-size:11.5px;font-weight:700;text-align:right;padding:11px 13px;border-bottom:1px solid var(--line2);white-space:nowrap;position:sticky;top:0}
td{padding:11px 13px;border-bottom:1px solid color-mix(in srgb,var(--blue) 8%,transparent);vertical-align:middle}
tr:hover td{background:color-mix(in srgb,var(--blue) 4.5%,transparent)}
tr:last-child td{border-bottom:none}
th .icn{width:13px;height:13px;color:var(--accHi)}
.uname{font-weight:800;color:var(--txt)}
.uuuid{font-size:10.5px;color:var(--mut2);direction:ltr;text-align:right;max-width:130px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pb{height:7px;background:color-mix(in srgb,var(--blue) 13%,transparent);border-radius:99px;overflow:hidden;min-width:90px}
.pb i{display:block;height:100%;border-radius:99px;background:var(--accGrad2);box-shadow:0 0 9px color-mix(in srgb,var(--cyan) 50%,transparent);transition:width .4s}
.pb i.warn{background:linear-gradient(90deg,#d97706,#fbbf24)}
.pb i.bad{background:linear-gradient(90deg,#e11d48,#f43f5e)}
.pb i.inf{background:linear-gradient(90deg,#0d9488,#2fd98a)}
.badge{display:inline-block;font-size:10px;padding:2.5px 8px;border-radius:99px;border:1px solid var(--line2);color:var(--accLt);margin:1.5px 0 1.5px 4px;direction:ltr}
.badge.tls{color:#7ee2b8;border-color:rgba(47,217,138,.35)}
.badge.p{color:#fcd34d;border-color:rgba(251,191,36,.3)}
.badge.op{color:#93c5fd;border-color:rgba(124,58,237,.45);background:rgba(124,58,237,.12);direction:rtl}
.badge.fp{color:#a5b4fc;border-color:rgba(99,102,241,.45);background:rgba(99,102,241,.12);direction:rtl;margin-right:4px}
.btn:disabled{opacity:.55;cursor:wait;transform:none;filter:none}
.row-acts .btn.icon{transition:transform .15s}
.row-acts .btn.icon:hover{transform:translateY(-2px) scale(1.06)}
.row-acts{display:flex;gap:5px;flex-wrap:wrap}
.mut{color:var(--mut2);font-size:12px}
.note{font-size:12.5px;line-height:1.9;color:var(--mut)}
.notice{border:1px solid rgba(255,176,32,.35);background:rgba(255,176,32,.07);color:#ffd88a;border-radius:13px;padding:13px 16px;font-size:13px;margin-bottom:15px;line-height:1.9}
.locknote{display:flex;gap:11px;align-items:flex-start;border:1px solid color-mix(in srgb,var(--blue) 30%,transparent);background:color-mix(in srgb,var(--blue) 8%,transparent);border-radius:14px;padding:13px 15px;font-size:12.5px;line-height:1.95;color:var(--accLt);margin-bottom:15px}
.locknote .icn{width:19px;height:19px;margin-top:4px;flex-shrink:0;color:var(--accHi)}
.lockchip{font-size:9.5px;padding:2px 9px;border-radius:99px;border:1px solid rgba(255,176,32,.45);color:#ffd88a;background:rgba(255,176,32,.09);font-weight:700;letter-spacing:.4px}
.roitem{display:inline-block;font-size:11px;direction:ltr;border:1px solid var(--line);border-radius:8px;padding:3.5px 10px;color:var(--accLt);background:rgba(4,9,22,.6);margin:0 0 5px 5px;font-family:ui-monospace,monospace}
.tgcard{display:flex;align-items:center;gap:13px;margin-top:15px}
.tgcard img{width:44px;height:44px;object-fit:cover;border-radius:50%;box-shadow:0 0 16px color-mix(in srgb,var(--blue) 40%,transparent)}
.tgi{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;color:var(--accHi);background:color-mix(in srgb,var(--blue) 14%,transparent);border:1px solid var(--line2);flex-shrink:0}
.tgi .icn{width:20px;height:20px}
.chk{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--txt);cursor:pointer;user-select:none}
.chk input{width:16px;height:16px;accent-color:var(--blue)}
.pgrid{display:flex;flex-wrap:wrap;gap:7px}
.popt{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);border-radius:10px;padding:6px 11px;font-size:12.5px;cursor:pointer;transition:all .15s;color:var(--mut)}
.popt input{width:14px;height:14px;accent-color:var(--blue)}
.popt:has(input:checked){border-color:var(--blue);color:var(--txt);background:color-mix(in srgb,var(--blue) 13%,transparent);box-shadow:0 0 10px color-mix(in srgb,var(--blue) 15%,transparent)}
.lg{font-size:12px;color:var(--mut);margin-top:7px;line-height:1.9}

/* ---------- انتخابگر سفارشی (شیت مدرن — جایگزین dropdown خاموش سیستم) ---------- */
.pkfield{display:flex;align-items:center;gap:10px;background:rgba(5,10,24,.8);border:1px solid var(--line);color:var(--txt);border-radius:11px;padding:8px 13px;font-size:14px;cursor:pointer;transition:border .2s,box-shadow .2s;user-select:none;min-height:47px}
.pkfield:hover,.pkfield.open{border-color:var(--blue);box-shadow:0 0 12px color-mix(in srgb,var(--blue) 18%,transparent)}
.pkfield .pkic{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;background:color-mix(in srgb,var(--blue) 14%,transparent);border:1px solid var(--line2);flex-shrink:0;color:var(--accHi)}
.pkfield .pkic .icn{width:16px;height:16px}
.pkfield .pklbl{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600;font-size:13.5px}
.pkfield .pklbl.ph{color:var(--mut);font-weight:400}
.pkfield .pkchev{color:var(--mut);transition:transform .25s;flex-shrink:0;display:grid}
.pkfield.open .pkchev{transform:rotate(180deg)}
.pks-mask{position:fixed;inset:0;background:rgba(2,5,14,.72);backdrop-filter:blur(7px);z-index:140;display:flex;align-items:flex-end;justify-content:center;opacity:0;pointer-events:none;transition:opacity .22s}
.pks-mask.show{opacity:1;pointer-events:auto}
.pks{width:560px;max-width:100%;max-height:76vh;overflow:auto;background:var(--card2);border:1px solid var(--line2);border-bottom:none;border-radius:22px 22px 0 0;padding:9px 16px 22px;transform:translateY(46px);transition:transform .26s cubic-bezier(.2,.9,.3,1.1);box-shadow:0 -18px 50px rgba(0,0,0,.55)}
.pks-mask.show .pks{transform:translateY(0)}
.pks-grip{width:44px;height:4.5px;border-radius:99px;background:var(--line2);margin:4px auto 8px}
.pks-hd{display:flex;align-items:center;gap:9px;padding:4px 2px 11px;position:sticky;top:0;background:var(--card2);z-index:2}
.pks-hd b{font-size:14.5px}
.pks-hd .sp{flex:1}
.pks-hd .pkx{cursor:pointer;color:var(--mut);display:grid;padding:5px;border-radius:9px;border:1px solid var(--line);transition:all .15s}
.pks-hd .pkx:hover{color:var(--txt);border-color:var(--line2)}
.pkopt{display:flex;align-items:center;gap:12px;padding:10px 12px;border:1px solid transparent;border-radius:13px;cursor:pointer;transition:all .15s;margin-bottom:4px}
.pkopt:hover{background:color-mix(in srgb,var(--blue) 8%,transparent)}
.pkopt.sel{border-color:var(--blue);background:color-mix(in srgb,var(--blue) 12%,transparent);box-shadow:0 0 12px color-mix(in srgb,var(--blue) 14%,transparent)}
.pkopt .pkic{width:36px;height:36px;border-radius:11px;display:grid;place-items:center;flex-shrink:0;color:var(--accHi);background:color-mix(in srgb,var(--blue) 13%,transparent);border:1px solid var(--line2)}
.pkopt .pkic .icn{width:18px;height:18px}
.pkopt .pkt{flex:1;min-width:0}
.pkopt .pkt b{display:block;font-size:13.5px;color:var(--txt)}
.pkopt .pkt span{display:block;font-size:10.5px;color:var(--mut);margin-top:2px;line-height:1.7}
.pkopt .pkck{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;background:var(--accGrad);color:#fff;flex-shrink:0}
.pkopt .pkck .icn{width:12px;height:12px}
@media(min-width:640px){.pks-mask{align-items:center;padding:18px}.pks{border-radius:20px;border-bottom:1px solid var(--line2);max-height:80vh}}
/* ---------- مخزن آی‌پی پرسرعت ---------- */
.rpgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(215px,1fr));gap:8px;margin-top:9px}
.rpit{display:flex;align-items:center;gap:9px;border:1px solid var(--line);border-radius:11px;padding:8px 10px;background:rgba(5,10,24,.55);transition:border .15s,transform .15s}
.rpit:hover{border-color:var(--line2);transform:translateY(-1px)}
.rpit .rpi{width:28px;height:28px;border-radius:8px;display:grid;place-items:center;background:color-mix(in srgb,var(--cyan) 13%,transparent);border:1px solid var(--line2);color:var(--accHi);flex-shrink:0}
.rpit .rpi .icn{width:14px;height:14px}
.rpit .rpt{flex:1;min-width:0}
.rpit .rpt b{display:block;font-size:10.8px;direction:ltr;text-align:right;font-family:ui-monospace,monospace;color:var(--accLt);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rpit .rpt span{display:block;font-size:9.3px;color:var(--mut);margin-top:1.5px}
.rpit .rpa{font-size:9.5px;font-weight:800;padding:4px 10px;border-radius:99px;border:1px solid var(--blue);color:var(--accHi);cursor:pointer;background:transparent;transition:all .15s;flex-shrink:0}
.rpit .rpa:hover{background:color-mix(in srgb,var(--blue) 16%,transparent)}
.rpit.in{border-color:color-mix(in srgb,var(--ok) 55%,transparent)}
.rpfl{font-style:normal;font-size:11px;margin-inline-end:3px;filter:drop-shadow(0 1px 1px rgba(0,0,0,.4))}
#rp-cc{font-size:10px;color:var(--accLt)}
#rp-cc b{color:var(--accHi)}
.rpit.in .rpa{border-color:var(--ok);color:var(--ok)}
.rpit.testing .rpa{opacity:.55;pointer-events:none}

/* ---------- فرم ساخت کاربر گروه‌بندی‌شده ---------- */
.fgrp{border:1px solid var(--line);border-radius:14px;padding:15px 15px 9px;margin-bottom:13px;background:rgba(6,11,26,.45);position:relative}
.fgrp::before{content:'';position:absolute;inset:0;border-radius:14px;pointer-events:none;opacity:0;transition:opacity .25s;
 background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 12%,transparent),transparent 45%,color-mix(in srgb,var(--cyan) 9%,transparent));}
.fgrp:hover::before{opacity:1}
.fgtitle{display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:800;color:var(--accLt);margin-bottom:12px}
.fgtitle .icn{width:15px;height:15px;color:var(--accHi)}
.fgtitle .fnum{width:19px;height:19px;border-radius:7px;display:grid;place-items:center;font-size:10px;font-weight:800;color:var(--accLt);background:color-mix(in srgb,var(--blue) 16%,transparent);border:1px solid var(--line2)}
.nu-preview{border:1px dashed var(--line2);border-radius:14px;padding:13px 15px;margin-top:6px;background:color-mix(in srgb,var(--blue) 5%,transparent)}
.nvp-title{font-size:12px;font-weight:800;color:var(--accLt);display:flex;align-items:center;gap:7px;margin-bottom:9px}
.nvp-grid{display:flex;gap:7px;flex-wrap:wrap}
.nvp{display:inline-flex;flex-direction:column;background:rgba(4,9,22,.6);border:1px solid var(--line);border-radius:10px;padding:6px 12px;min-width:88px}
.nvp .n1{font-size:9.5px;color:var(--mut2)}
.nvp .n2{font-size:12px;font-weight:800;color:var(--accLt);margin-top:2px}
.spin{animation:spin .9s linear infinite}

/* ---------- آواتار و فهرست کاربران تازه ---------- */
.rct{display:flex;align-items:center;gap:10px;padding:8.5px 2px;border-bottom:1px dashed color-mix(in srgb,var(--blue) 14%,transparent);font-size:12.5px}
.rct:last-child{border-bottom:none}
.uav{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-weight:900;font-size:14px;color:var(--txt);flex-shrink:0;background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 55%,transparent),color-mix(in srgb,var(--cyan) 30%,transparent));border:1px solid var(--line2);box-shadow:0 4px 14px color-mix(in srgb,var(--blue) 28%,transparent)}
.rct .rn{font-weight:800;color:var(--txt)}
.rct .rv{margin-right:auto;font-size:11px;color:var(--mut);white-space:nowrap;display:flex;align-items:center;gap:6px}
.step{display:flex;align-items:flex-start;gap:10px;padding:8px 2px;font-size:12.5px;line-height:1.8}
.step .sn{width:22px;height:22px;border-radius:8px;display:grid;place-items:center;font-size:10.5px;font-weight:800;color:var(--accLt);background:color-mix(in srgb,var(--blue) 16%,transparent);border:1px solid var(--line2);flex-shrink:0;margin-top:2px}
.step .st-x{color:var(--mut)}
.step .st-x b{color:var(--accLt)}
.gstrow{display:flex;gap:7px;flex-wrap:wrap;margin-top:9px}
.gst{flex:1;min-width:110px;background:rgba(6,11,26,.65);border:1px solid var(--line);border-radius:11px;padding:9px 12px;text-align:center}
.gst .g1{font-size:10.5px;color:var(--mut2)}
.gst .g2v{font-size:13.5px;font-weight:800;color:var(--accLt);margin-top:3px}
.gst .g2v.hl{background:var(--numGrad);-webkit-background-clip:text;background-clip:text;color:transparent}
.panel-card.hoverglow{position:relative}
.panel-card.hoverglow::before{content:'';position:absolute;inset:-1px;border-radius:var(--rad);padding:1px;pointer-events:none;opacity:0;transition:opacity .25s;
 background:var(--ringGrad);
 -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
.panel-card.hoverglow:hover::before{opacity:1}

/* ---------- مودال ---------- */
.mask{position:fixed;inset:0;background:rgba(2,5,14,.78);backdrop-filter:blur(6px);z-index:120;display:flex;align-items:center;justify-content:center;padding:18px}
.modal{width:620px;max-width:97vw;max-height:92vh;overflow:auto;background:var(--card2);border:1px solid var(--line2);border-radius:20px;padding:23px;
 box-shadow:0 30px 80px rgba(0,0,0,.7),0 0 40px color-mix(in srgb,var(--blue) 14%,transparent);animation:fadein .22s ease}
.modal h3{font-size:16px;margin-bottom:15px;display:flex;align-items:center;gap:9px}
.mfoot{display:flex;gap:9px;justify-content:flex-start;margin-top:17px}
.linkbox{display:flex;align-items:center;gap:8px;background:rgba(4,9,22,.85);border:1px solid var(--line);border-radius:11px;padding:9px 12px;margin-bottom:8px}
.linkbox code{flex:1;direction:ltr;text-align:left;font-size:11px;color:var(--accLt);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:ui-monospace,monospace}
.linkbox .cp{cursor:pointer;font-size:11px;padding:4px 10px;border-radius:8px;border:1px solid var(--line2);background:color-mix(in srgb,var(--blue) 10%,transparent);color:var(--accLt);white-space:nowrap;display:inline-flex;align-items:center;gap:5px}
.linkbox .cp:hover{background:color-mix(in srgb,var(--blue) 22%,transparent)}
.linkbox .cp .icn{width:12px;height:12px}
.qrwrap{display:flex;justify-content:center;padding:16px;background:#fff;border-radius:14px;margin:13px 0}
.qrwrap svg{width:230px;height:230px}
#toast{position:fixed;bottom:26px;right:50%;transform:translateX(50%);background:var(--accGrad);color:#fff;
 padding:11px 24px;border-radius:13px;font-size:13.5px;font-weight:700;box-shadow:0 12px 34px rgba(8,47,116,.5);z-index:160;animation:fadein .2s ease}
.sechd{display:flex;align-items:center;gap:11px;margin-bottom:14px;flex-wrap:wrap}
.sechd .sp{flex:1}
.inp-sm{max-width:220px}
.kbd{direction:ltr;display:inline-block;background:color-mix(in srgb,var(--blue) 12%,transparent);border:1px solid var(--line);border-radius:7px;padding:2px 8px;font-size:11px;color:var(--accLt)}
@media (max-width:900px){
 .app{flex-direction:column}
 .f3,.f2{grid-template-columns:1fr}
 .g2{grid-template-columns:1fr}
 .hero-in{flex-direction:column;text-align:center}
 .hero-chips{justify-content:center}
 .mask{padding:10px;align-items:center}
 .modal{width:100%;max-width:100%;max-height:calc(100vh - 20px);max-height:calc(100dvh - 20px);padding:18px 16px calc(20px + env(safe-area-inset-bottom));border-radius:18px;-webkit-overflow-scrolling:touch}
 #m-edit .modal{padding-bottom:0}
 #m-edit .mfoot{position:sticky;bottom:0;z-index:3;margin:14px -16px 0;padding:12px 16px calc(14px + env(safe-area-inset-bottom));background:var(--card2);border-top:1px solid var(--line)}
 #m-edit .mfoot .btn{flex:1}
 #toast{bottom:calc(76px + env(safe-area-inset-bottom))}
}
/* ---------- انیمیشن‌های میکرو و بخش تلگرام ---------- */
@keyframes fadeUp{from{opacity:0;transform:translateY(15px)}to{opacity:1;transform:none}}
@keyframes popIn{from{opacity:0;transform:scale(.9)}to{opacity:1;transform:scale(1)}}
@keyframes rippleX{to{transform:scale(3);opacity:0}}
@keyframes shineMove{0%{transform:translateX(-170%) skewX(-18deg)}100%{transform:translateX(280%) skewX(-18deg)}}
@keyframes livePulse{0%,100%{box-shadow:0 0 0 0 rgba(47,217,138,.5)}70%{box-shadow:0 0 0 7px rgba(47,217,138,0)}}
@keyframes gradShift{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
@keyframes shakeX{0%,100%{transform:translateX(0)}20%{transform:translateX(-9px)}40%{transform:translateX(8px)}60%{transform:translateX(-6px)}80%{transform:translateX(4px)}}
@keyframes spinIn{from{opacity:0;transform:rotate(-120deg) scale(.6)}to{opacity:1;transform:rotate(0) scale(1)}}
/* دکمه‌ها: ریپل + فشردن + درخشش */
.btn{position:relative;overflow:hidden;transition:transform .16s cubic-bezier(.34,1.56,.64,1),filter .2s,box-shadow .2s}
.btn:hover{transform:translateY(-2px)}
.btn:active{transform:translateY(0) scale(.94)}
.btn:focus-visible{outline:2px solid var(--accHi);outline-offset:2px}
.btn:not(.ghost):not(.danger)::before{content:'';position:absolute;inset:0;background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.34) 50%,transparent 62%);transform:translateX(-170%) skewX(-18deg);pointer-events:none}
.btn:not(.ghost):not(.danger):hover::before{animation:shineMove .9s ease}
.btn.danger::before{content:'';position:absolute;inset:0;background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.3) 50%,transparent 62%);transform:translateX(-170%) skewX(-18deg);pointer-events:none}
.btn.danger:hover::before{animation:shineMove .9s ease}
.ripple{position:absolute;border-radius:50%;background:rgba(255,255,255,.38);pointer-events:none;animation:rippleX .65s ease-out forwards;z-index:1}
.ghost .ripple{background:color-mix(in srgb,var(--blue) 26%,transparent)}
.pkopt,.cp,.tsw,.roitem{position:relative;overflow:hidden}
/* ورود کارت‌ها با تاخیر پلکانی */
section.sec.act>*{animation:fadeUp .5s cubic-bezier(.22,.9,.36,1) both}
section.sec.act>*:nth-child(2){animation-delay:.06s}
section.sec.act>*:nth-child(3){animation-delay:.12s}
section.sec.act>*:nth-child(4){animation-delay:.18s}
section.sec.act>*:nth-child(5){animation-delay:.24s}
section.sec.act>*:nth-child(6){animation-delay:.3s}
section.sec.act>*:nth-child(7){animation-delay:.36s}
#login-card,#setup-card{animation:popIn .6s cubic-bezier(.34,1.56,.64,1)}
.card3d.shake{animation:shakeX .5s ease}
/* ردیف جدول + ناوبری */
tbody tr{transition:background .18s,transform .18s}
tbody tr:hover{background:color-mix(in srgb,var(--blue) 7%,transparent)}
.nav button{transition:transform .18s,background .18s,color .18s}
.nav button:hover{transform:translateX(-4px)}
.nav button.act{transform:none}
/* چیپ متصلین */
.conns{display:inline-flex;align-items:center;gap:7px;font-size:12px;font-weight:800;padding:4px 12px;border-radius:99px;border:1px solid var(--line2);color:var(--mut);background:rgba(4,9,22,.5)}
.conns.on{color:var(--ok);border-color:rgba(47,217,138,.45);background:rgba(47,217,138,.09)}
.conns i{width:8px;height:8px;border-radius:99px;background:currentColor;flex-shrink:0}
.conns.on i{animation:livePulse 1.7s infinite}
/* ===== بخش ${_k(244)} تلگرام ===== */
.tg-gen{display:flex;flex-direction:column;gap:12px}
.tg-big{width:100%;padding:15px;font-size:15.5px}
.tgres{border:1px dashed var(--line2);border-radius:15px;padding:15px;animation:popIn .4s cubic-bezier(.34,1.56,.64,1) both;background:rgba(4,9,22,.45)}
.tg-host{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:11px}
.tg-host b{font-family:ui-monospace,monospace;font-size:13.5px;color:var(--accLt);direction:ltr}
.tg-ms{font-size:11.5px;font-weight:800;padding:3px 11px;border-radius:99px;border:1px solid}
.tg-ms.g{color:var(--ok);border-color:rgba(47,217,138,.4);background:rgba(47,217,138,.08)}
.tg-ms.m{color:#ffd88a;border-color:rgba(255,176,32,.4);background:rgba(255,176,32,.08)}
.tg-ms.b{color:var(--bad);border-color:rgba(255,84,112,.4);background:rgba(255,84,112,.08)}
.tg-ok{font-size:11px;color:var(--ok);border:1px solid rgba(47,217,138,.4);background:rgba(47,217,138,.08);border-radius:99px;padding:3px 10px;font-weight:700}
.tg-links{display:flex;flex-direction:column;gap:8px}
.tg-hist{display:flex;gap:7px;flex-wrap:wrap;margin-top:4px}
.tg-hist span{font-size:10.5px;font-family:ui-monospace,monospace;direction:ltr;border:1px solid var(--line);border-radius:8px;padding:3px 9px;color:var(--mut);background:rgba(4,9,22,.55);animation:fadeUp .4s both}
.tg-sponsor{display:flex;align-items:center;gap:13px;border:1px solid color-mix(in srgb,#229ED9 36%,transparent);background:linear-gradient(135deg,rgba(34,158,217,.12),rgba(34,158,217,.03));border-radius:15px;padding:14px}
.tg-sponsor img{width:46px;height:46px;border-radius:50%;box-shadow:0 0 18px rgba(34,158,217,.45)}
.bot-status{display:flex;flex-direction:column;gap:7px;font-size:12.5px}
.bot-status .k{color:var(--mut);min-width:92px;display:inline-block}
.bot-status .v{font-weight:700;color:var(--txt)}
.stt-b{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;font-weight:800;padding:3px 11px;border-radius:99px;border:1px solid}
.stt-b.on{color:var(--ok);border-color:rgba(47,217,138,.45);background:rgba(47,217,138,.09)}
.stt-b.off{color:var(--mut);border-color:var(--line2);background:rgba(4,9,22,.5)}
/* اسکرول‌بار و انتخاب رنگی */
::selection{background:color-mix(in srgb,var(--blue) 40%,transparent);color:#fff}
::-webkit-scrollbar{width:9px;height:9px}
::-webkit-scrollbar-thumb{background:color-mix(in srgb,var(--blue) 32%,transparent);border-radius:99px;border:2px solid var(--bg0)}
::-webkit-scrollbar-thumb:hover{background:color-mix(in srgb,var(--blue) 55%,transparent)}
::-webkit-scrollbar-track{background:transparent}
/* آیکون‌های رنگی متنوع (تنوع رنگی کارت‌ها) */
.panel-card:nth-child(4n) .hic{filter:hue-rotate(75deg)}
.panel-card:nth-child(4n+1) .hic{filter:hue-rotate(160deg)}
.panel-card:nth-child(4n+2) .hic{filter:hue-rotate(240deg)}
.card.stat:nth-child(6n) .sic{filter:hue-rotate(70deg)}
.card.stat:nth-child(6n+2) .sic{filter:hue-rotate(150deg)}
.card.stat:nth-child(6n+4) .sic{filter:hue-rotate(230deg)}

/* ═══════════ GOD · LUXE — مروارید و طلا ═══════════ */
#lux-greet,#lux-bg{display:none}
html[data-skin="lux"]:root{
  --g:184,145,58; --p:184,145,58;
  --bg0:#f6f0e6; --bg1:#efe7da; --card:rgba(255,255,255,.74); --card2:#fffdf9;
  --line:rgba(176,141,74,.18); --line2:rgba(176,141,74,.38);
  --blue:#b8913a; --cyan:#c98b7a; --txt:#26221c; --mut:#7d7466; --mut2:#a39a8b;
  --ok:#3f8f5f; --warn:#b7791f; --bad:#b4413a; --rad:24px;
  --glow:0 18px 40px -20px rgba(110,80,30,.28); --accLt:#8a6a1f; --accHi:#b8913a;
  --accGrad:linear-gradient(135deg,#c9a24a,#e8cf86); --accGrad2:linear-gradient(90deg,#c9a24a,#d9a596);
  --foil:linear-gradient(115deg,#8f6b1f 0%,#c9a24a 20%,#f3dc95 40%,#fff3cf 50%,#e2c06b 62%,#a67c2a 82%,#7d5a17 100%);
  --foilT:linear-gradient(115deg,#7a5714 0%,#a98128 25%,#d9b65c 45%,#efd48a 52%,#b88d2f 64%,#8a6418 85%,#6b4c10 100%);
  --numGrad:var(--foil); --accTextGrad:var(--foil);
  --cardGrad:rgba(255,255,255,.75); --sideGrad:transparent;
  --ringGrad:linear-gradient(135deg,rgba(201,162,74,.6),rgba(201,162,74,0) 40%,rgba(217,165,150,.5) 85%);
  --conic:conic-gradient(from 0deg,#c9a24a,#f3dc95,#c98b7a,#c9a24a);
  --orbA:transparent; --orbB:transparent; --orbC:transparent; --star:#c9a24a;
  --serif:'Parastoo','Vazirmatn',serif; --num:'Playfair Display','Parastoo','Vazirmatn',serif;
  --pad:clamp(18px,4vw,64px);
}
html[data-skin="lux"] body{background:#f6f0e6;color:var(--txt)}
html[data-skin="lux"] body::before{content:'';position:fixed;inset:0;z-index:-2;pointer-events:none;opacity:1;animation:none;
  background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600' viewBox='0 0 600 600'><defs><radialGradient id='g' cx='0' cy='0' r='600' gradientUnits='userSpaceOnUse'><stop offset='0' stop-color='white'/><stop offset='.55' stop-color='white' stop-opacity='.7'/><stop offset='1' stop-color='white' stop-opacity='0'/></radialGradient><mask id='k'><rect width='600' height='600' fill='url(%23g)'/></mask></defs><g mask='url(%23k)'><path d='M60.0 0.0 L570.0 0.0 M59.8 5.2 L567.8 49.7 M59.1 10.4 L561.3 99.0 M58.0 15.5 L550.6 147.5 M56.4 20.5 L535.6 195.0 M54.4 25.4 L516.6 240.9 M52.0 30.0 L493.6 285.0 M49.1 34.4 L466.9 326.9 M46.0 38.6 L436.6 366.4 M42.4 42.4 L403.1 403.1 M38.6 46.0 L366.4 436.6 M34.4 49.1 L326.9 466.9 M30.0 52.0 L285.0 493.6 M25.4 54.4 L240.9 516.6 M20.5 56.4 L195.0 535.6 M15.5 58.0 L147.5 550.6 M10.4 59.1 L99.0 561.3 M5.2 59.8 L49.7 567.8 M0.0 60.0 L0.0 570.0' fill='none' stroke='%23b8913a' stroke-width='.6' stroke-opacity='.42'/><path d='M90.0 0.0 A90 90 0 0 1 0.0 90.0 M150.0 0.0 A150 150 0 0 1 0.0 150.0 M215.0 0.0 A215 215 0 0 1 0.0 215.0 M285.0 0.0 A285 285 0 0 1 0.0 285.0 M360.0 0.0 A360 360 0 0 1 0.0 360.0 M440.0 0.0 A440 440 0 0 1 0.0 440.0 M520.0 0.0 A520 520 0 0 1 0.0 520.0' fill='none' stroke='%23b8913a' stroke-width='1.2' stroke-opacity='.5'/></g></svg>") no-repeat top left/min(46vw,560px) auto,url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600' viewBox='0 0 600 600'><defs><radialGradient id='g' cx='600' cy='600' r='600' gradientUnits='userSpaceOnUse'><stop offset='0' stop-color='white'/><stop offset='.55' stop-color='white' stop-opacity='.7'/><stop offset='1' stop-color='white' stop-opacity='0'/></radialGradient><mask id='k'><rect width='600' height='600' fill='url(%23g)'/></mask></defs><g mask='url(%23k)'><path d='M540.0 600.0 L30.0 600.0 M540.2 594.8 L32.2 550.3 M540.9 589.6 L38.7 501.0 M542.0 584.5 L49.4 452.5 M543.6 579.5 L64.4 405.0 M545.6 574.6 L83.4 359.1 M548.0 570.0 L106.4 315.0 M550.9 565.6 L133.1 273.1 M554.0 561.4 L163.4 233.6 M557.6 557.6 L196.9 196.9 M561.4 554.0 L233.6 163.4 M565.6 550.9 L273.1 133.1 M570.0 548.0 L315.0 106.4 M574.6 545.6 L359.1 83.4 M579.5 543.6 L405.0 64.4 M584.5 542.0 L452.5 49.4 M589.6 540.9 L501.0 38.7 M594.8 540.2 L550.3 32.2 M600.0 540.0 L600.0 30.0' fill='none' stroke='%23b8913a' stroke-width='.6' stroke-opacity='.42'/><path d='M510.0 600.0 A90 90 0 0 1 600.0 510.0 M450.0 600.0 A150 150 0 0 1 600.0 450.0 M385.0 600.0 A215 215 0 0 1 600.0 385.0 M315.0 600.0 A285 285 0 0 1 600.0 315.0 M240.0 600.0 A360 360 0 0 1 600.0 240.0 M160.0 600.0 A440 440 0 0 1 600.0 160.0 M80.0 600.0 A520 520 0 0 1 600.0 80.0' fill='none' stroke='%23b8913a' stroke-width='1.2' stroke-opacity='.5'/></g></svg>") no-repeat bottom right/min(40vw,480px) auto,url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='900' height='900'><filter id='m' x='0' y='0' width='100%' height='100%'><feTurbulence type='turbulence' baseFrequency='0.0035 0.009' numOctaves='5' seed='11' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.62  0 0 0 0 0.54  0 0 0 0 0.42  -5 0 0 0 1.05'/></filter><rect width='100%' height='100%' filter='url(%23m)' opacity='.28'/></svg>") repeat 0 0/900px 900px}
html[data-skin="lux"] body::after{content:'';position:fixed;inset:0;z-index:-1;pointer-events:none;opacity:.55;animation:none;background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .35  0 0 0 0 .28  0 0 0 0 .2  0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='.35'/></svg>") repeat 0 0/180px 180px}
html[data-skin="lux"] #lux-bg{display:block;position:fixed;inset:0;z-index:-3;overflow:hidden;pointer-events:none;
  background:radial-gradient(1200px 700px at 50% -10%,#fffaf2,transparent 70%),linear-gradient(180deg,#f8f3ea,#f3ebdf)}
html[data-skin="lux"] .lux-blob{position:absolute;border-radius:50%;filter:blur(70px);opacity:.6;will-change:transform;
  translate:calc(var(--px,0) * var(--d,30px)) calc(var(--py,0) * var(--d,30px));transition:translate 1.2s cubic-bezier(.2,.7,.2,1)}
html[data-skin="lux"] .lux-blob.b1{width:520px;height:520px;top:-140px;right:-80px;background:#f3d9a4;--d:40px;animation:luxFloat1 26s ease-in-out infinite}
html[data-skin="lux"] .lux-blob.b2{width:460px;height:460px;bottom:-160px;left:-100px;background:#f2c9c0;--d:-35px;animation:luxFloat2 30s ease-in-out infinite}
html[data-skin="lux"] .lux-blob.b3{width:380px;height:380px;top:38%;left:30%;background:#e6dcf2;--d:25px;opacity:.45;animation:luxFloat3 34s ease-in-out infinite}
html[data-skin="lux"] .lux-blob.b4{width:300px;height:300px;top:12%;left:8%;background:#d9e8da;--d:-20px;opacity:.45;animation:luxFloat1 38s ease-in-out infinite reverse}
html[data-skin="lux"] ::selection{background:rgba(201,162,74,.28);color:#26221c}
html[data-skin="lux"] ::-webkit-scrollbar{width:9px;height:9px}
html[data-skin="lux"] ::-webkit-scrollbar-thumb{background:rgba(184,145,58,.35);border-radius:9px}
html[data-skin="lux"] ::-webkit-scrollbar-track{background:transparent}

/* ── چیدمان: بدون سایدبار، داک شناور، هدر سبک ── */
html[data-skin="lux"] .app{display:block;position:relative;min-height:100vh}
html[data-skin="lux"] aside{display:contents}
html[data-skin="lux"] main{position:static;padding:108px var(--pad) 150px}
html[data-skin="lux"] .side-brand{position:absolute;top:24px;right:var(--pad);z-index:20;padding:0;gap:13px}
html[data-skin="lux"] .side-brand img{width:50px;height:50px;padding:2.5px;background:var(--foil);box-shadow:0 10px 24px -10px rgba(120,90,30,.6)}
html[data-skin="lux"] .side-brand .nm{font:700 24px var(--num);letter-spacing:7px;background:var(--foilT);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;animation:luxShimmer 9s linear infinite}
html[data-skin="lux"] .side-brand .tg{color:var(--mut);font-size:11.5px}
html[data-skin="lux"] .side-foot{display:none}
html[data-skin="lux"] .topbar{display:grid;grid-template-columns:1fr;gap:4px;margin-bottom:34px;position:static}
html[data-skin="lux"] .topbar .sp{display:none}
html[data-skin="lux"] #kvchip{position:absolute;top:36px;left:calc(var(--pad) + 96px)}
html[data-skin="lux"] #btn-logout{position:absolute;top:31px;left:var(--pad);width:84px}
html[data-skin="lux"] #lux-greet{display:flex;align-items:center;gap:10px;color:var(--mut);font-size:13.5px}
html[data-skin="lux"] #lux-greet::before{content:'';width:28px;height:1px;background:linear-gradient(90deg,transparent,#b8913a)}
html[data-skin="lux"] #lux-greet b{color:#8a6a1f;font-weight:600}
html[data-skin="lux"] #page-title{font:700 42px var(--serif);color:var(--txt);line-height:1.25;letter-spacing:0}
html[data-skin="lux"] #page-title::after{content:'';display:block;width:64px;height:3px;margin-top:12px;border-radius:3px;background:var(--foil);background-size:200% 100%;animation:luxShimmer 7s linear infinite}

/* ── داک شناور ── */
html[data-skin="lux"] .nav{position:fixed;z-index:70;bottom:26px;left:50%;transform:translateX(-50%);flex-direction:row;align-items:center;gap:6px;padding:9px;border-radius:999px;
  background:rgba(255,255,255,.62);backdrop-filter:blur(26px) saturate(1.8);-webkit-backdrop-filter:blur(26px) saturate(1.8);border:1px solid rgba(255,255,255,.95);
  box-shadow:0 28px 60px -20px rgba(90,65,25,.38),0 2px 8px rgba(90,65,25,.08),inset 0 1px 0 #fff}
html[data-skin="lux"] .nav button{width:56px;height:56px;padding:0;border-radius:50%;justify-content:center;background:transparent;color:#6f6656;position:relative;z-index:1;box-shadow:none;
  transition:transform .4s cubic-bezier(.3,1.6,.5,1),color .35s,background .35s}
html[data-skin="lux"] .nav button svg{width:23px;height:23px}
html[data-skin="lux"] .nav button span.txt{position:absolute;bottom:calc(100% + 16px);left:50%;transform:translate(-50%,6px);opacity:0;pointer-events:none;white-space:nowrap;
  background:#26221c;color:#f3dc95;font-size:12.5px;font-weight:600;padding:7px 14px;border-radius:999px;transition:opacity .2s,transform .2s;box-shadow:0 10px 24px -8px rgba(0,0,0,.4)}
html[data-skin="lux"] .nav button:hover{transform:translateY(-7px) scale(1.1);background:transparent;color:#26221c}
html[data-skin="lux"] .nav button:hover span.txt{opacity:1;transform:translate(-50%,0)}
html[data-skin="lux"] .nav button.act{color:#fff;background:var(--foil);box-shadow:0 10px 22px -8px rgba(150,110,30,.65)}
html[data-skin="lux"] .nav.lux-ind-on button.act{background:transparent;box-shadow:none}
html[data-skin="lux"] .nav button.act svg{filter:drop-shadow(0 1px 1px rgba(90,60,10,.45))}
html[data-skin="lux"] .lux-ind{position:absolute;z-index:0;border-radius:999px;background:var(--foil);background-size:220% 100%;pointer-events:none;
  box-shadow:0 12px 24px -8px rgba(150,110,30,.7),inset 0 1px 0 rgba(255,255,255,.75);
  transition:left .6s cubic-bezier(.65,0,.25,1),top .6s cubic-bezier(.65,0,.25,1),width .6s,height .6s;animation:luxShimmer 8s linear infinite}
html[data-skin="lux"] .nav .cnt{position:absolute;top:1px;left:1px;margin:0;min-width:19px;height:19px;padding:0 5px;display:grid;place-items:center;border-radius:10px;
  background:#26221c;color:#f3dc95;border:2px solid #fff;font:700 10px var(--num);z-index:2}

/* ── کارت‌های شیشهٔ مرواریدی ── */
html[data-skin="lux"] .card,html[data-skin="lux"] .panel-card,html[data-skin="lux"] .gq-tile{position:relative;overflow:hidden;
  background:linear-gradient(165deg,rgba(255,255,255,.9),rgba(255,255,255,.62));backdrop-filter:blur(20px) saturate(1.5);-webkit-backdrop-filter:blur(20px) saturate(1.5);
  border:1px solid rgba(255,255,255,.92);border-radius:26px;
  box-shadow:inset 0 1px 0 #fff,0 1px 2px rgba(90,65,25,.05),0 24px 48px -26px rgba(90,65,25,.3);
  transform:none!important;transition:translate .5s cubic-bezier(.2,.7,.2,1),box-shadow .5s}
html[data-skin="lux"] .card:hover,html[data-skin="lux"] .panel-card:hover,html[data-skin="lux"] .gq-tile:hover{translate:0 -4px;box-shadow:inset 0 1px 0 #fff,0 2px 4px rgba(90,65,25,.05),0 34px 60px -28px rgba(90,65,25,.4)}
html[data-skin="lux"] .card::before,html[data-skin="lux"] .panel-card::before,html[data-skin="lux"] .panel-card.hoverglow::before{content:'';position:absolute;inset:0 30px auto 30px;height:1px;padding:0;border-radius:0;opacity:1;
  -webkit-mask:none;mask:none;background:linear-gradient(90deg,transparent,rgba(184,145,58,.7),transparent);pointer-events:none}
html[data-skin="lux"] .card::after,html[data-skin="lux"] .panel-card::after,html[data-skin="lux"] .stat::after{display:none}
html[data-skin="lux"] .t3d:hover{box-shadow:inset 0 1px 0 #fff,0 2px 4px rgba(90,65,25,.05),0 34px 60px -28px rgba(90,65,25,.4)}
html[data-skin="lux"] .panel-card{padding:26px 28px}
html[data-skin="lux"] .panel-card h2{font:700 20px var(--serif);color:var(--txt);letter-spacing:0;margin-bottom:18px}
html[data-skin="lux"] .panel-card h2 .hic{width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,#fdf6e6,#f1e2bf);color:#8a6a1f;box-shadow:inset 0 0 0 1px rgba(184,145,58,.35);filter:none!important}
html[data-skin="lux"] .panel-card h2 .ln{height:1px;background:linear-gradient(270deg,rgba(184,145,58,.45),transparent)}
html[data-skin="lux"] .panel-card .hic,html[data-skin="lux"] .card .sic{filter:none!important}

/* ── هیرو ── */
html[data-skin="lux"] #sec-dash .hero-in{padding:32px 36px;gap:26px;min-height:150px;border-radius:32px;
  background:linear-gradient(120deg,rgba(255,251,243,.95) 0%,rgba(248,236,216,.92) 50%,rgba(244,220,211,.9) 100%)}
html[data-skin="lux"] #sec-dash .hero-in::before{inset:0 auto 0 0;width:min(52%,560px);height:auto;background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='320' viewBox='0 0 600 320'><path d='M0.0 90.0 L0.0 -460.0 M7.3 90.4 L64.8 -456.6 M14.6 91.5 L128.9 -446.5 M21.6 93.4 L191.6 -429.7 M28.5 96.1 L252.2 -406.4 M35.0 99.4 L310.0 -376.9 M41.1 103.4 L364.4 -341.6 M46.8 108.0 L414.9 -300.7 M52.0 113.2 L460.7 -254.9 M56.6 118.9 L501.6 -204.4 M60.6 125.0 L536.9 -150.0 M63.9 131.5 L566.4 -92.2 M66.6 138.4 L589.7 -31.6 M68.5 145.4 L606.5 31.1 M69.6 152.7 L616.6 95.2 M70.0 160.0 L620.0 160.0 M69.6 167.3 L616.6 224.8 M68.5 174.6 L606.5 288.9 M66.6 181.6 L589.7 351.6 M63.9 188.5 L566.4 412.2 M60.6 195.0 L536.9 470.0 M56.6 201.1 L501.6 524.4 M52.0 206.8 L460.7 574.9 M46.8 212.0 L414.9 620.7 M41.1 216.6 L364.4 661.6 M35.0 220.6 L310.0 696.9 M28.5 223.9 L252.2 726.4 M21.6 226.6 L191.6 749.7 M14.6 228.5 L128.9 766.5 M7.3 229.6 L64.8 776.6 M0.0 230.0 L0.0 780.0' fill='none' stroke='%23b8913a' stroke-width='.7' stroke-opacity='0.45'/><path d='M0.0 90.0 A70 70 0 0 1 0.0 230.0 M0.0 40.0 A120 120 0 0 1 0.0 280.0 M0.0 -15.0 A175 175 0 0 1 0.0 335.0 M0.0 -75.0 A235 235 0 0 1 0.0 395.0 M0.0 -140.0 A300 300 0 0 1 0.0 460.0' fill='none' stroke='%23b8913a' stroke-width='1.3' stroke-opacity='0.55'/></svg>") no-repeat left center/auto 140%;opacity:.4}
html[data-skin="lux"] .hero-logo,html[data-skin="lux"] #sec-dash .hero-logo{width:88px;height:88px;padding:3px;background:var(--foil);box-shadow:0 16px 34px -12px rgba(150,110,30,.6);transform:none}
html[data-skin="lux"] .hero-t1{font:700 30px var(--serif);color:var(--txt)}
html[data-skin="lux"] .hero-t1 b{color:#8a6a1f}
html[data-skin="lux"] .hero-t2{font-size:13px;color:var(--mut);margin-top:6px}
html[data-skin="lux"] .hero-chips{margin-top:14px}

/* ── داشبورد بنتو ── */
html[data-skin="lux"] #sec-dash .g-stats{grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:18px;margin-top:20px!important}
html[data-skin="lux"] .g-stats .stat{padding:22px 24px;animation:none}
html[data-skin="lux"] .g-stats .stat:nth-child(1){grid-column:span 2;grid-row:span 2;display:flex;flex-direction:column;justify-content:space-between;
  background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='320' viewBox='0 0 600 320'><path d='M0.0 90.0 L0.0 -460.0 M7.3 90.4 L64.8 -456.6 M14.6 91.5 L128.9 -446.5 M21.6 93.4 L191.6 -429.7 M28.5 96.1 L252.2 -406.4 M35.0 99.4 L310.0 -376.9 M41.1 103.4 L364.4 -341.6 M46.8 108.0 L414.9 -300.7 M52.0 113.2 L460.7 -254.9 M56.6 118.9 L501.6 -204.4 M60.6 125.0 L536.9 -150.0 M63.9 131.5 L566.4 -92.2 M66.6 138.4 L589.7 -31.6 M68.5 145.4 L606.5 31.1 M69.6 152.7 L616.6 95.2 M70.0 160.0 L620.0 160.0 M69.6 167.3 L616.6 224.8 M68.5 174.6 L606.5 288.9 M66.6 181.6 L589.7 351.6 M63.9 188.5 L566.4 412.2 M60.6 195.0 L536.9 470.0 M56.6 201.1 L501.6 524.4 M52.0 206.8 L460.7 574.9 M46.8 212.0 L414.9 620.7 M41.1 216.6 L364.4 661.6 M35.0 220.6 L310.0 696.9 M28.5 223.9 L252.2 726.4 M21.6 226.6 L191.6 749.7 M14.6 228.5 L128.9 766.5 M7.3 229.6 L64.8 776.6 M0.0 230.0 L0.0 780.0' fill='none' stroke='%23b8913a' stroke-width='.7' stroke-opacity='0.20'/><path d='M0.0 90.0 A70 70 0 0 1 0.0 230.0 M0.0 40.0 A120 120 0 0 1 0.0 280.0 M0.0 -15.0 A175 175 0 0 1 0.0 335.0 M0.0 -75.0 A235 235 0 0 1 0.0 395.0 M0.0 -140.0 A300 300 0 0 1 0.0 460.0' fill='none' stroke='%23b8913a' stroke-width='1.3' stroke-opacity='0.25'/></svg>") no-repeat left bottom/auto 115%,linear-gradient(150deg,rgba(255,252,245,.96),rgba(246,234,210,.92))}
html[data-skin="lux"] .g-stats .stat:nth-child(6){grid-column:span 4;display:grid;grid-template-columns:auto 1fr auto;align-items:center;gap:20px}
html[data-skin="lux"] .g-stats .stat:nth-child(6) .val{margin:0;text-align:center}
html[data-skin="lux"] .stat .stat-top{gap:12px}
html[data-skin="lux"] .stat .sic{width:46px;height:46px;border-radius:50%;transform:none;box-shadow:inset 0 0 0 1px rgba(0,0,0,.04);background:#f5ead2;color:#8a6a1f}
html[data-skin="lux"] .g-stats .stat:nth-child(2) .sic{background:#e2eee3;color:#3f7a55}
html[data-skin="lux"] .g-stats .stat:nth-child(3) .sic{background:#f6e0da;color:#a2584a}
html[data-skin="lux"] .g-stats .stat:nth-child(4) .sic{background:#e0e9f3;color:#46688f}
html[data-skin="lux"] .g-stats .stat:nth-child(5) .sic{background:#f5ead2;color:#8a6a1f}
html[data-skin="lux"] .g-stats .stat:nth-child(6) .sic{background:#ebe3f3;color:#6b5690}
html[data-skin="lux"] .stat .lbl{font-size:13.5px;color:var(--mut);font-weight:600}
html[data-skin="lux"] .stat .val,html[data-skin="lux"] .stat.hl .val{font:600 38px var(--num);color:var(--txt);background:none;-webkit-background-clip:border-box;background-clip:border-box;
  -webkit-text-fill-color:currentColor;letter-spacing:0;transform:none;direction:ltr;text-align:right;margin-top:14px}
html[data-skin="lux"] .g-stats .stat:nth-child(1) .val{font-size:88px;line-height:1;background:var(--foilT);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;
  color:transparent;-webkit-text-fill-color:transparent;animation:luxShimmer 9s linear infinite;filter:drop-shadow(0 6px 10px rgba(150,110,30,.18))}
html[data-skin="lux"] .g-stats .stat:nth-child(1) .lbl{font:700 19px var(--serif);color:var(--txt)}
html[data-skin="lux"] .stat .sub{font-size:12px;color:var(--mut2);transform:none}

/* ── ردیف‌ها، سهمیه، نوارها ── */
html[data-skin="lux"] .sysrow{border-bottom:1px solid rgba(184,145,58,.12)}
html[data-skin="lux"] .sysrow .k{color:var(--mut)}
html[data-skin="lux"] .sysrow .v{color:var(--txt);font-weight:600}
html[data-skin="lux"] .qitem{border-radius:20px;background:rgba(255,255,255,.72);border:1px solid rgba(184,145,58,.16)}
html[data-skin="lux"] .qv{font:600 24px var(--num);color:var(--txt)}
html[data-skin="lux"] .qbar,html[data-skin="lux"] .pb{height:7px;border-radius:7px;background:rgba(184,145,58,.13)}
html[data-skin="lux"] .qbar i,html[data-skin="lux"] .pb i{border-radius:7px;background:var(--foil)!important;box-shadow:0 2px 6px rgba(150,110,30,.3)}

/* ── جدول: ردیف‌های شناور ── */
html[data-skin="lux"] .tblwrap{border:0;border-radius:0;background:transparent;padding:0 4px 10px;overflow-x:auto}
html[data-skin="lux"] table{border-collapse:separate;border-spacing:0 12px}
html[data-skin="lux"] th{background:transparent;color:var(--mut2);font-weight:600;font-size:12px;border:0;padding:4px 16px}
html[data-skin="lux"] td{background:rgba(255,255,255,.84);border:0;border-top:1px solid #fff;border-bottom:1px solid rgba(184,145,58,.1);padding:14px 16px;transition:background .3s}
html[data-skin="lux"] tbody td:first-child{border-radius:0 22px 22px 0}
html[data-skin="lux"] tbody td:last-child{border-radius:22px 0 0 22px}
html[data-skin="lux"] tbody tr{filter:drop-shadow(0 12px 18px rgba(90,65,25,.08));transition:translate .35s cubic-bezier(.2,.7,.2,1)}
html[data-skin="lux"] tbody tr:hover{translate:0 -3px}
html[data-skin="lux"] tbody tr:hover td{background:#fff}
html[data-skin="lux"] .uav{width:44px;height:44px;border-radius:50%;background:linear-gradient(135deg,#fdf6e6,#ecd7aa);color:#7d5a17;font:700 17px var(--num);
  box-shadow:0 0 0 2px #fff,0 0 0 3.5px rgba(184,145,58,.6),0 8px 16px -6px rgba(150,110,30,.4)}
html[data-skin="lux"] .stt,html[data-skin="lux"] .conns,html[data-skin="lux"] .gq-chip,html[data-skin="lux"] .badge{border-radius:999px}
html[data-skin="lux"] .conns{background:#fff;border:1px solid #eadfca;color:var(--mut)}
html[data-skin="lux"] .conns.on{color:#2f7a4f;border-color:rgba(63,143,95,.35);background:rgba(63,143,95,.08)}
html[data-skin="lux"] .stt.bad,html[data-skin="lux"] .qst.bad,html[data-skin="lux"] .qpct.bad,html[data-skin="lux"] .gq-chip.bad{color:#a33a32;background:rgba(180,65,58,.08);border-color:rgba(180,65,58,.3)}
html[data-skin="lux"] .stt.warn,html[data-skin="lux"] .qst.warn,html[data-skin="lux"] .qpct.warn,html[data-skin="lux"] .gq-chip.warn{color:#9a6512;background:rgba(183,121,31,.09);border-color:rgba(183,121,31,.32)}
html[data-skin="lux"] .badge.p,html[data-skin="lux"] .lockchip{color:#8a6a1f;background:rgba(184,145,58,.1);border-color:rgba(184,145,58,.35)}
html[data-skin="lux"] .btn.icon{width:38px;height:38px;padding:0;border-radius:50%}

/* ── دکمه‌ها ── */
html[data-skin="lux"] .btn{border-radius:999px;font-weight:600;letter-spacing:0;transition:translate .3s,box-shadow .3s,background .3s,color .3s}
html[data-skin="lux"] .btn:not(.ghost):not(.danger){background:#26221c;color:#f3dc95;box-shadow:0 12px 24px -12px rgba(38,34,28,.7),inset 0 1px 0 rgba(255,255,255,.12)}
html[data-skin="lux"] .btn:not(.ghost):not(.danger):hover{background:var(--foil);background-size:220% 100%;color:#26221c;filter:none;translate:0 -2px}
html[data-skin="lux"] .btn.ghost{background:rgba(255,255,255,.88);color:#7a5d1e;border:1px solid rgba(184,145,58,.4);box-shadow:0 6px 14px -8px rgba(90,65,25,.25)}
html[data-skin="lux"] .btn.ghost:hover{background:#fff;border-color:#b8913a;color:#5e4614;translate:0 -2px;filter:none}
html[data-skin="lux"] .btn.ghost.on{background:linear-gradient(135deg,#fdf6e6,#f1e2bf);border-color:#b8913a;color:#5e4614}
html[data-skin="lux"] .btn.danger{background:#8e2a2a;color:#fff;box-shadow:0 12px 24px -12px rgba(142,42,42,.6)}
html[data-skin="lux"] .btn.danger:hover{filter:brightness(1.1);translate:0 -2px}
html[data-skin="lux"] .btn:hover{transform:none}
html[data-skin="lux"] .btn:active{transform:scale(.97)}

/* ── فرم‌ها ── */
html[data-skin="lux"] input,html[data-skin="lux"] textarea,html[data-skin="lux"] select{background:rgba(255,255,255,.88);border:1px solid #e6dac4;border-radius:14px;color:var(--txt);box-shadow:inset 0 1px 2px rgba(90,65,25,.05)}
html[data-skin="lux"] input:focus,html[data-skin="lux"] textarea:focus,html[data-skin="lux"] select:focus{border-color:#b8913a;box-shadow:0 0 0 4px rgba(184,145,58,.15)}
html[data-skin="lux"] input::placeholder,html[data-skin="lux"] textarea::placeholder{color:#b3a994}
html[data-skin="lux"] input[type=checkbox],html[data-skin="lux"] input[type=radio]{accent-color:#a8822f}
html[data-skin="lux"] label,html[data-skin="lux"] .lbl{color:var(--mut)}
html[data-skin="lux"] .fgrp{background:rgba(255,255,255,.55);border:1px solid rgba(184,145,58,.15);border-radius:22px}
html[data-skin="lux"] .fgtitle{color:#7a5d1e;font:700 16px var(--serif)}
html[data-skin="lux"] .fnum{width:26px;height:26px;border-radius:50%;background:var(--foil);color:#fff;border:0;font-family:var(--num);text-shadow:0 1px 1px rgba(90,60,10,.4)}
html[data-skin="lux"] .pkfield,html[data-skin="lux"] .linkbox,html[data-skin="lux"] .roitem,html[data-skin="lux"] .nvp,html[data-skin="lux"] .rpit,html[data-skin="lux"] .gst,html[data-skin="lux"] .tgres,html[data-skin="lux"] .tg-hist span,html[data-skin="lux"] .stt-b.off{background:rgba(255,255,255,.8);border-color:#eadfca;color:var(--txt);border-radius:14px}
html[data-skin="lux"] .pkic{background:linear-gradient(135deg,#fdf6e6,#f1e2bf);color:#8a6a1f}

/* ── چیپ و اعلان ── */
html[data-skin="lux"] .chip{border-radius:999px;background:rgba(255,255,255,.88);border:1px solid #eadfca;color:#6f6656}
html[data-skin="lux"] .chip.on{color:#2f7a4f;border-color:rgba(63,143,95,.35);background:rgba(63,143,95,.08)}
html[data-skin="lux"] .chip.off{color:#a33a32;border-color:rgba(180,65,58,.35)}
html[data-skin="lux"] .notice,html[data-skin="lux"] .locknote,html[data-skin="lux"] .qbanner,html[data-skin="lux"] .warnb{border-radius:18px;background:linear-gradient(135deg,#fffaf0,#f8ecd8);border:1px solid rgba(184,145,58,.3);color:#5e4614}
html[data-skin="lux"] .qbanner b,html[data-skin="lux"] .qbanner .icn,html[data-skin="lux"] .notice .icn,html[data-skin="lux"] .locknote .icn{color:#8a6a1f}
html[data-skin="lux"] .note,html[data-skin="lux"] .hint,html[data-skin="lux"] .mut{color:var(--mut)}
html[data-skin="lux"] .pkopt .pkck,html[data-skin="lux"] .tg-ms.m{color:#8a6a1f}

/* ── مودال، شیت، توست ── */
html[data-skin="lux"] .mask,html[data-skin="lux"] .pks-mask{background:rgba(70,55,30,.22);backdrop-filter:blur(12px) saturate(1.2);-webkit-backdrop-filter:blur(12px) saturate(1.2)}
html[data-skin="lux"] .modal{background:linear-gradient(170deg,#fffdf9,#fbf5ec);border:1px solid #fff;border-radius:30px;box-shadow:0 44px 90px -30px rgba(70,50,20,.5),inset 0 1px 0 #fff;
  animation:luxModal .55s cubic-bezier(.2,.8,.2,1)}
html[data-skin="lux"] .modal h3{font:700 24px var(--serif);color:var(--txt)}
html[data-skin="lux"] #m-edit .mfoot{background:#fffbf5}
html[data-skin="lux"] .pks{background:#fffdf9;color:var(--txt)}
html[data-skin="lux"] #toast{background:#26221c;color:#f3dc95;border:0;border-radius:999px;box-shadow:0 18px 40px -12px rgba(0,0,0,.45)}

/* ── ورود ── */
html[data-skin="lux"] .scene{padding:30px 16px}
html[data-skin="lux"] .card3d{width:448px;padding:48px 42px 34px;border-radius:38px;transform:none!important;
  background:linear-gradient(165deg,rgba(255,255,255,.92),rgba(255,255,255,.66));backdrop-filter:blur(28px) saturate(1.7);-webkit-backdrop-filter:blur(28px) saturate(1.7);
  border:1px solid #fff;box-shadow:0 60px 110px -44px rgba(90,65,25,.5),inset 0 1px 0 #fff}
html[data-skin="lux"] .card3d::before{content:'';position:absolute;inset:0 48px auto 48px;height:1px;padding:0;border-radius:0;opacity:1;-webkit-mask:none;mask:none;animation:none;
  background:linear-gradient(90deg,transparent,#c9a24a,transparent)}
html[data-skin="lux"] .card3d .shine{display:none}
html[data-skin="lux"] .halo{width:124px;height:124px;margin-bottom:22px}
html[data-skin="lux"] .halo img{box-shadow:0 0 0 4px #fff,0 22px 40px -14px rgba(90,65,25,.6)}
html[data-skin="lux"] .halo::before{content:'';position:absolute;inset:-10px;border-radius:50%;border:0;opacity:1;z-index:0;background:var(--conic);animation:luxSpin 9s linear infinite;
  -webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 2px),#000 calc(100% - 1.5px));mask:radial-gradient(farthest-side,transparent calc(100% - 2px),#000 calc(100% - 1.5px))}
html[data-skin="lux"] .halo::after{content:'';position:absolute;inset:-34px;border-radius:50%;border:0;opacity:1;z-index:-1;animation:none;filter:none;-webkit-mask:none;mask:none;
  background:radial-gradient(circle,rgba(243,217,164,.55),transparent 68%)}
html[data-skin="lux"] .brand{font:700 50px var(--num);letter-spacing:13px;padding-left:13px;transform:none;background:var(--foilT);background-size:220% 100%;
  -webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;animation:luxShimmer 9s linear infinite}
html[data-skin="lux"] .brand-sub{font:400 16px var(--serif);color:var(--mut);margin:8px 0 28px}
html[data-skin="lux"] .lg-note{color:var(--mut2)}
html[data-skin="lux"] .lg-note .icn{color:#b8913a}
html[data-skin="lux"] .auth-foot{color:var(--mut)}
html[data-skin="lux"] .auth-foot a{color:#8a6a1f}
html[data-skin="lux"] .ver-chip{border-radius:999px;border-color:rgba(184,145,58,.45);color:#8a6a1f;background:transparent;letter-spacing:2px}
html[data-skin="lux"] #btn-login{padding:15px;font-size:16px}

/* ── ورود بخش‌ها ── */
html[data-skin="lux"] section.sec.act{animation:luxIn .75s cubic-bezier(.2,.7,.2,1)}
html[data-skin="lux"] section.sec.act>*{animation:luxRise .8s cubic-bezier(.2,.7,.2,1) backwards}
html[data-skin="lux"] section.sec.act>*:nth-child(2){animation-delay:.07s}html[data-skin="lux"] section.sec.act>*:nth-child(3){animation-delay:.14s}
html[data-skin="lux"] section.sec.act>*:nth-child(4){animation-delay:.21s}html[data-skin="lux"] section.sec.act>*:nth-child(n+5){animation-delay:.28s}

/* ── موبایل ── */
@media (max-width:900px){
 html[data-skin="lux"] main{padding:84px 14px 124px!important}
 html[data-skin="lux"] #kvchip{top:24px;left:auto;right:14px}
 html[data-skin="lux"] #btn-logout{top:20px;left:14px}
 html[data-skin="lux"] #page-title{font-size:32px}
 html[data-skin="lux"] .nav{left:10px!important;right:10px!important;transform:none;bottom:calc(10px + env(safe-area-inset-bottom));border-radius:28px;padding:6px!important;gap:2px!important;justify-content:space-around}
 html[data-skin="lux"] .nav button{width:auto;height:60px;border-radius:22px!important;flex:1;box-shadow:none!important;color:#7d7466}
 html[data-skin="lux"] .nav button:hover{transform:none}
 html[data-skin="lux"] .nav button span.txt{position:static;opacity:1;transform:none;background:none;color:inherit;padding:0;box-shadow:none;font-size:10px!important;font-weight:600}
 html[data-skin="lux"] .nav button.act{color:#fff!important;box-shadow:none!important}
 html[data-skin="lux"] .lux-ind{border-radius:22px!important}
 html[data-skin="lux"] td{padding:10px 10px!important}
 html[data-skin="lux"] .conns{white-space:nowrap;display:inline-flex!important;flex-direction:row!important;writing-mode:horizontal-tb}
 html[data-skin="lux"] tbody td:first-child{min-width:190px}
 html[data-skin="lux"] .row-acts{flex-wrap:nowrap!important;gap:6px!important}
 html[data-skin="lux"] .row-acts .btn{width:36px!important;height:36px!important;flex-shrink:0}
 html[data-skin="lux"] .nav .cnt{top:3px!important;left:auto!important;right:8px;margin:0!important}
 html[data-skin="lux"] #sec-dash .g-stats{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px}
 html[data-skin="lux"] .g-stats .stat:nth-child(1){grid-column:span 2;grid-row:auto}
 html[data-skin="lux"] .g-stats .stat:nth-child(6){grid-column:span 2;grid-template-columns:auto 1fr}
 html[data-skin="lux"] .g-stats .stat:nth-child(6) .sub{grid-column:span 2}
 html[data-skin="lux"] .g-stats .stat:nth-child(1) .val{font-size:64px}
 html[data-skin="lux"] .stat .val,html[data-skin="lux"] .stat.hl .val{font-size:30px}
 html[data-skin="lux"] #sec-dash .hero-in{padding:26px 20px}
 html[data-skin="lux"] .hero-t1{font-size:24px}
 html[data-skin="lux"] .card3d{padding:40px 24px 28px;border-radius:32px}
 html[data-skin="lux"] .lux-blob{opacity:.45}
}
@media (prefers-reduced-motion:reduce){
 html[data-skin="lux"] *,html[data-skin="lux"] *::before,html[data-skin="lux"] *::after{animation:none!important;transition:none!important}
}
@keyframes luxShimmer{0%{background-position:0% 50%}100%{background-position:220% 50%}}
@keyframes luxFloat1{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(-60px,50px) scale(1.08)}}
@keyframes luxFloat2{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(70px,-40px) scale(1.1)}}
@keyframes luxFloat3{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(-40px,-60px) scale(.92)}}
@keyframes luxSpin{to{transform:rotate(360deg)}}
@keyframes luxIn{0%{opacity:0;filter:blur(8px)}100%{opacity:1;filter:none}}
@keyframes luxRise{0%{opacity:0;translate:0 18px}100%{opacity:1;translate:0 0}}
@keyframes luxModal{0%{opacity:0;transform:translateY(16px) scale(.97)}100%{opacity:1;transform:none}}

/* QR overlay (inline styles) */
html[data-skin="lux"] body>div[style*="rgba(6,8,12"]{background:rgba(246,240,230,.86)!important;backdrop-filter:blur(14px) saturate(1.2)}
html[data-skin="lux"] body>div[style*="rgba(6,8,12"]>div[style*="background:#fff"]{border-radius:22px!important;box-shadow:0 30px 70px -20px rgba(80,60,20,.35),0 0 0 1px rgba(184,145,58,.45)!important}
html[data-skin="lux"] body>div[style*="rgba(6,8,12"]>div[style*="color:#e8ecf3"]{color:#7d7466!important}
html[data-skin="lux"] body>div[style*="rgba(6,8,12"]>button{background:#1d1a15!important;color:#e8cf8f!important;border-radius:999px!important;padding:10px 30px!important}
html[data-skin="lux"] #ed-name{color:#8a6a1f!important;font-family:var(--num);font-style:italic}
html[data-skin="lux"] .fnum{font-family:'Vazirmatn',sans-serif!important;font-weight:800;font-size:12px}

html[data-skin="lux"] #sec-settings>.grid,html[data-skin="lux"] #sec-tools .grid{align-items:start}

/* ═══════════ پایهٔ مشترک پوسته‌های روشن (aurora / persia / pop) ═══════════ */
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]){
  --g:var(--k-rgb); --p:var(--k-rgb);
  --bg0:var(--k-bg); --bg1:var(--k-bg); --card:var(--k-card); --card2:var(--k-card2);
  --line:var(--k-line); --line2:var(--k-line2);
  --blue:var(--k-acc); --cyan:var(--k-acc2); --txt:var(--k-ink); --mut:var(--k-mut); --mut2:var(--k-mut2);
  --rad:var(--k-r); --glow:var(--k-shadow); --accLt:var(--k-acc-d); --accHi:var(--k-acc);
  --accGrad:var(--k-grad); --accGrad2:var(--k-grad); --numGrad:var(--k-grad); --accTextGrad:var(--k-grad);
  --cardGrad:var(--k-card); --sideGrad:transparent; --ringGrad:var(--k-grad); --conic:var(--k-conic);
  --k-in-bc:var(--k-line2);
  --orbA:transparent; --orbB:transparent; --orbC:transparent; --star:var(--k-acc);
}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) body{background:var(--k-bg)!important;color:var(--k-ink)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) body::before,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) body::after{content:none;animation:none}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) #lux-bg{display:block;position:fixed;inset:0;z-index:-3;overflow:hidden;pointer-events:none}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .lux-blob{position:absolute;border-radius:50%;will-change:transform;
  translate:calc(var(--px,0) * var(--d,30px)) calc(var(--py,0) * var(--d,30px));transition:translate 1.2s cubic-bezier(.2,.7,.2,1)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) ::selection{background:var(--k-soft);color:var(--k-ink)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) ::-webkit-scrollbar{width:9px;height:9px}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) ::-webkit-scrollbar-thumb{background:var(--k-line2);border-radius:9px}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) ::-webkit-scrollbar-track{background:transparent}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) #lux-greet{display:flex;align-items:center;gap:10px;color:var(--k-mut);font-size:13.5px}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) #lux-greet b{color:var(--k-acc-d);font-weight:800}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .side-foot{display:none}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .nav.lux-ind-on button.act{background:transparent!important;box-shadow:none!important}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .lux-ind{position:absolute;z-index:0;pointer-events:none;transition:left .55s cubic-bezier(.65,0,.25,1),top .55s cubic-bezier(.65,0,.25,1),width .55s,height .55s}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .nav button{position:relative;z-index:1}

/* کارت‌ها */
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .card,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .panel-card,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .gq-tile{position:relative;overflow:hidden;background:var(--k-card);border:var(--k-card-b);border-radius:var(--k-r);
  box-shadow:var(--k-shadow);transform:none!important;transition:translate .35s cubic-bezier(.2,.7,.2,1),box-shadow .35s}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .card:hover,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .panel-card:hover,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .gq-tile:hover,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .t3d:hover{box-shadow:var(--k-shadow-h)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .card::before,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .panel-card::before,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .panel-card.hoverglow::before{content:none}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .card::after,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .panel-card::after,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .stat::after{display:none}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .panel-card{padding:24px 26px}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .panel-card h2{font-family:var(--k-fh);font-size:19px;color:var(--k-ink);letter-spacing:0;margin-bottom:16px}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .panel-card h2 .hic{background:var(--k-soft);color:var(--k-acc-d);box-shadow:none;filter:none!important}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .panel-card h2 .ln{height:1px;background:var(--k-line2)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .panel-card .hic,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .card .sic{filter:none!important}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .hero-t1{font-family:var(--k-fh)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .hero-t2{color:var(--k-mut)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .hero-logo{transform:none}

/* آمار */
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .g-stats .stat{animation:none}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .stat .sic{filter:none!important;transform:none;box-shadow:none;background:var(--k-soft);color:var(--k-acc-d)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .stat .lbl{color:var(--k-mut);font-weight:700}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .stat .val,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .stat.hl .val{font-family:var(--k-fn);font-weight:800;color:var(--k-ink);background:none;-webkit-background-clip:border-box;background-clip:border-box;
  -webkit-text-fill-color:currentColor;letter-spacing:0;transform:none;filter:none}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .stat .sub{color:var(--k-mut2);transform:none}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .sysrow{border-bottom:1px solid var(--k-line)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .sysrow .k{color:var(--k-mut)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .sysrow .v{color:var(--k-ink);font-weight:700}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .qitem{background:var(--k-card2);border:1px solid var(--k-line);border-radius:var(--k-r-sm)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .qv{font-family:var(--k-fn);color:var(--k-ink)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .qbar,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .pb{height:8px;border-radius:8px;background:var(--k-soft)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .qbar i,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .pb i{border-radius:8px;background:var(--k-grad)!important}

/* جدول */
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .tblwrap{border:0;border-radius:0;background:transparent;padding:0 4px 10px;overflow-x:auto}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) th{background:transparent;color:var(--k-mut);font-weight:700;font-size:12px;border:0}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) td{background:var(--k-card2);color:var(--k-ink);border-color:var(--k-line)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .uav{font-family:var(--k-fn);font-weight:800}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .conns{background:var(--k-card2);border:1px solid var(--k-line2);color:var(--k-mut);white-space:nowrap}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .conns.on{color:#1f8a55;border-color:rgba(31,138,85,.4);background:rgba(31,138,85,.08)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .stt.bad,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .qst.bad,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .qpct.bad,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .gq-chip.bad{color:#c0392b;background:rgba(192,57,43,.08);border-color:rgba(192,57,43,.35)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .stt.warn,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .qst.warn,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .qpct.warn,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .gq-chip.warn{color:#a8650c;background:rgba(214,137,16,.1);border-color:rgba(214,137,16,.38)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .badge.p,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .lockchip{color:var(--k-acc-d);background:var(--k-soft);border-color:var(--k-line2)}

/* دکمه‌ها */
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .btn{font-weight:800;letter-spacing:0}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .btn:not(.ghost):not(.danger){background:var(--k-btn-bg)!important;color:var(--k-btn-fg)!important;border:var(--k-btn-b)!important;box-shadow:var(--k-btn-sh)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .btn:not(.ghost):not(.danger):hover{filter:none;box-shadow:var(--k-btn-sh-h)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .btn.ghost{background:var(--k-ghost-bg)!important;color:var(--k-ghost-fg);border:var(--k-ghost-b)!important;box-shadow:var(--k-ghost-sh)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .btn.ghost:hover{filter:none;box-shadow:var(--k-btn-sh-h)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .btn.ghost.on{background:var(--k-soft)!important;color:var(--k-acc-d)!important;border-color:var(--k-acc)!important}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .btn.danger{background:#d64545!important;color:#fff!important;border:var(--k-danger-b)!important;box-shadow:var(--k-danger-sh)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .btn:active{transform:scale(.96)}

/* فرم‌ها */
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) input,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) textarea,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) select{background:var(--k-in-bg);border:var(--k-in-b);border-radius:var(--k-r-in);color:var(--k-ink);box-shadow:none}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) input:not([type=checkbox]):not([type=radio]),html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) select,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) textarea{border-color:var(--k-in-bc)!important}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) input:focus,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) textarea:focus,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) select:focus{border-color:var(--k-acc)!important;box-shadow:var(--k-focus)!important}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) input::placeholder,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) textarea::placeholder{color:var(--k-mut2)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) input[type=checkbox],html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) input[type=radio]{accent-color:var(--k-acc)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) label,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .lbl{color:var(--k-mut)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .fgrp{background:var(--k-card2);border:1px solid var(--k-line);border-radius:var(--k-r-sm)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .fgtitle{color:var(--k-acc-d);font-family:var(--k-fh)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .fnum{background:var(--k-acc);color:#fff;border:0;font-family:'Vazirmatn',sans-serif!important;font-weight:800;font-size:12px}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .pkfield,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .linkbox,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .roitem,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .nvp,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .rpit,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .gst,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .tgres,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .tg-hist span,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .stt-b.off{background:var(--k-in-bg);border-color:var(--k-line2);color:var(--k-ink)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .pkic{background:var(--k-soft);color:var(--k-acc-d)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .chip{background:var(--k-card2);border:1px solid var(--k-line2);color:var(--k-mut)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .chip.on{color:#1f8a55;border-color:rgba(31,138,85,.4);background:rgba(31,138,85,.08)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .chip.off{color:#c0392b;border-color:rgba(192,57,43,.38)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .notice,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .locknote,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .qbanner,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .warnb{background:var(--k-soft);border:1px solid var(--k-line2);color:var(--k-ink)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .qbanner b,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .qbanner .icn,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .notice .icn,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .locknote .icn{color:var(--k-acc-d)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .note,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .hint,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .mut{color:var(--k-mut)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .pkopt .pkck,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .tg-ms.m{color:var(--k-acc-d)}

/* مودال، شیت، توست */
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .mask,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .pks-mask{background:var(--k-mask);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .modal{background:var(--k-modal);border:var(--k-card-b);border-radius:var(--k-r);box-shadow:var(--k-modal-sh);animation:luxModal .45s cubic-bezier(.2,.8,.2,1)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .modal h3{font-family:var(--k-fh);color:var(--k-ink)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) #m-edit .mfoot{background:var(--k-card2)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .pks{background:var(--k-card2);color:var(--k-ink)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) #toast{background:var(--k-ink);color:#fff;border:0}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) #ed-name{color:var(--k-acc-d)!important}

/* ورود */
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .card3d{transform:none!important}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .card3d .shine{display:none}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .card3d::before{content:none;animation:none}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .halo::after{animation:none;filter:none}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .brand{transform:none}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .brand-sub{color:var(--k-mut)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .lg-note{color:var(--k-mut2)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .lg-note .icn{color:var(--k-acc)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .auth-foot{color:var(--k-mut)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .auth-foot a{color:var(--k-acc-d)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .ver-chip{border-color:var(--k-line2);color:var(--k-acc-d);background:transparent}

/* QR */
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) body>div[style*="rgba(6,8,12"]{background:var(--k-mask)!important;backdrop-filter:blur(12px)}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) body>div[style*="rgba(6,8,12"]>div[style*="color:#e8ecf3"]{color:var(--k-ink)!important}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) body>div[style*="rgba(6,8,12"]>button{background:var(--k-ink)!important;color:#fff!important}

html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .row-acts{flex-wrap:nowrap}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) #sec-settings>.grid,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) #sec-tools .grid{align-items:start}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) section.sec.act>*{animation:luxRise .6s cubic-bezier(.2,.7,.2,1) backwards}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) section.sec.act>*:nth-child(2){animation-delay:.06s}html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) section.sec.act>*:nth-child(3){animation-delay:.12s}
html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) section.sec.act>*:nth-child(n+4){animation-delay:.18s}
@media (max-width:900px){
 html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) aside{background:transparent!important;border-top:0!important;-webkit-backdrop-filter:none;backdrop-filter:none}
 html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .nav button.act{box-shadow:none!important}
 html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) td{padding:10px 10px!important}
 html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) tbody td:first-child{min-width:190px}
 html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .row-acts{flex-wrap:nowrap!important;gap:6px!important}
 html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .row-acts .btn{width:36px!important;height:36px!important;flex-shrink:0}
}
@media (prefers-reduced-motion:reduce){
 html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) *,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) *::before,html:is([data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) *::after{animation:none!important;transition:none!important}
}

/* ═══════════ GOD · AURORA — شیشهٔ رنگین‌کمانی ═══════════ */
html[data-skin="aurora"]{
  --k-rgb:123,92,255; --k-bg:#f3f4fd; --k-ink:#1b1d3a; --k-mut:#666b8f; --k-mut2:#9a9dbb;
  --k-acc:#7b5cff; --k-acc2:#ff5fa2; --k-acc-d:#5b3df0; --k-soft:rgba(123,92,255,.1);
  --k-grad:linear-gradient(120deg,#7b5cff 0%,#c058ff 45%,#ff5fa2 100%);
  --k-conic:conic-gradient(from 0deg,#7b5cff,#ff5fa2,#ffb86b,#5ce1c6,#7b5cff);
  --k-line:rgba(123,92,255,.12); --k-line2:rgba(123,92,255,.26);
  --k-card:linear-gradient(160deg,rgba(255,255,255,.78),rgba(255,255,255,.5)) padding-box,linear-gradient(135deg,rgba(123,92,255,.55),rgba(255,255,255,.7) 40%,rgba(255,95,162,.45) 75%,rgba(92,225,198,.55)) border-box;
  --k-card-b:1.5px solid transparent; --k-card2:rgba(255,255,255,.7);
  --k-shadow:0 20px 50px -24px rgba(70,50,170,.35),inset 0 1px 0 rgba(255,255,255,.9);
  --k-shadow-h:0 30px 60px -24px rgba(70,50,170,.45),inset 0 1px 0 rgba(255,255,255,.9);
  --k-r:28px; --k-r-sm:18px; --k-r-in:16px;
  --k-fh:'Vazirmatn',sans-serif; --k-fn:'Outfit','Vazirmatn',sans-serif;
  --k-btn-bg:linear-gradient(120deg,#7b5cff,#c058ff 50%,#ff5fa2); --k-btn-fg:#fff; --k-btn-b:0;
  --k-btn-sh:0 12px 26px -10px rgba(140,70,255,.65); --k-btn-sh-h:0 18px 34px -10px rgba(140,70,255,.8);
  --k-ghost-bg:rgba(255,255,255,.7); --k-ghost-fg:#4b3fb0; --k-ghost-b:1px solid rgba(123,92,255,.3); --k-ghost-sh:0 6px 16px -10px rgba(70,50,170,.4);
  --k-danger-b:0; --k-danger-sh:0 12px 24px -12px rgba(214,69,69,.7);
  --k-in-bg:rgba(255,255,255,.75); --k-in-b:1px solid rgba(123,92,255,.2); --k-focus:0 0 0 4px rgba(123,92,255,.18);
  --k-mask:rgba(40,30,90,.18); --k-modal:linear-gradient(165deg,rgba(255,255,255,.95),rgba(246,243,255,.92)); --k-modal-sh:0 50px 100px -30px rgba(60,40,160,.5);
}
html[data-skin="aurora"] #lux-bg{background:linear-gradient(180deg,#f7f5ff,#eef3ff)}
html[data-skin="aurora"] .lux-blob{filter:blur(80px);opacity:.75}
html[data-skin="aurora"] .lux-blob.b1{width:620px;height:620px;top:-180px;right:-120px;background:#ffa6d8;--d:50px;animation:luxFloat1 22s ease-in-out infinite}
html[data-skin="aurora"] .lux-blob.b2{width:560px;height:560px;bottom:-200px;left:-120px;background:#9ec0ff;--d:-45px;animation:luxFloat2 26s ease-in-out infinite}
html[data-skin="aurora"] .lux-blob.b3{width:480px;height:480px;top:30%;left:35%;background:#c9b3ff;--d:30px;animation:luxFloat3 30s ease-in-out infinite}
html[data-skin="aurora"] .lux-blob.b4{width:380px;height:380px;top:6%;left:12%;background:#8ef0d6;--d:-28px;opacity:.6;animation:luxFloat1 34s ease-in-out infinite reverse}
html[data-skin="aurora"] body::after{content:'';position:fixed;inset:0;z-index:-1;pointer-events:none;opacity:.35;background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .35  0 0 0 0 .28  0 0 0 0 .2  0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='.35'/></svg>") repeat 0 0/180px 180px}

/* ریل شناور سمت چپ که با هاور باز می‌شود */
html[data-skin="aurora"] .app{display:block;min-height:100vh}
html[data-skin="aurora"] aside{position:fixed;z-index:60;left:18px;top:18px;bottom:18px;height:auto;width:84px;padding:16px 12px;gap:10px;overflow:hidden;
  background:rgba(255,255,255,.55);backdrop-filter:blur(24px) saturate(1.8);-webkit-backdrop-filter:blur(24px) saturate(1.8);
  border:1px solid rgba(255,255,255,.9);border-radius:30px;box-shadow:0 30px 60px -24px rgba(70,50,170,.4),inset 0 1px 0 #fff;
  transition:width .45s cubic-bezier(.2,.8,.2,1)}
html[data-skin="aurora"] aside:hover{width:236px}
html[data-skin="aurora"] .side-brand{padding:4px 2px 14px;gap:12px;border-bottom:1px solid rgba(123,92,255,.12);flex-wrap:nowrap;white-space:nowrap}
html[data-skin="aurora"] .side-brand img{width:56px;height:56px;flex-shrink:0;padding:2.5px;background:var(--k-conic);box-shadow:0 10px 24px -8px rgba(140,70,255,.6)}
html[data-skin="aurora"] .side-brand .nm{font:800 22px var(--k-fn);letter-spacing:3px;background:var(--k-grad);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}
html[data-skin="aurora"] .side-brand .tg{color:var(--k-mut);font-size:11px}
html[data-skin="aurora"] .side-brand>div{opacity:0;transition:opacity .3s}
html[data-skin="aurora"] aside:hover .side-brand>div{opacity:1}
html[data-skin="aurora"] .nav{gap:6px;position:relative}
html[data-skin="aurora"] .nav button{height:56px;padding:0 16px;gap:16px;border-radius:18px;color:#5f6488;white-space:nowrap;overflow:hidden;background:transparent;transition:color .3s,background .3s}
html[data-skin="aurora"] .nav button svg{width:24px;height:24px;flex-shrink:0}
html[data-skin="aurora"] .nav button span.txt{opacity:0;transition:opacity .3s}
html[data-skin="aurora"] aside:hover .nav button span.txt{opacity:1}
html[data-skin="aurora"] .nav button:hover{background:rgba(123,92,255,.08);color:#1b1d3a}
html[data-skin="aurora"] .nav button.act{color:#fff;background:var(--k-grad)}
@media (min-width:901px){html[data-skin="aurora"] .lux-ind{left:0!important;right:0!important;width:auto!important}}
html[data-skin="aurora"] .lux-ind{border-radius:18px;background:var(--k-grad);background-size:200% 100%;
  box-shadow:0 12px 24px -8px rgba(140,70,255,.6);animation:luxShimmer 6s linear infinite alternate}
html[data-skin="aurora"] .nav .cnt{position:absolute;top:6px;left:38px;margin:0;min-width:18px;height:18px;padding:0 5px;display:grid;place-items:center;border-radius:9px;
  background:#ff5fa2;color:#fff;border:2px solid #fff;font:700 10px var(--k-fn);z-index:2}

html[data-skin="aurora"] main{margin-left:120px;padding:26px 34px 40px 28px}
html[data-skin="aurora"] .topbar{display:grid;grid-template-columns:1fr auto auto;grid-template-rows:auto auto;column-gap:12px;row-gap:4px;align-items:center;margin-bottom:26px;padding:18px 26px;
  background:rgba(255,255,255,.5);backdrop-filter:blur(20px) saturate(1.6);-webkit-backdrop-filter:blur(20px) saturate(1.6);border:1px solid rgba(255,255,255,.9);border-radius:26px;
  box-shadow:0 18px 40px -26px rgba(70,50,170,.35)}
html[data-skin="aurora"] .topbar .sp{display:none}
html[data-skin="aurora"] #lux-greet{grid-column:1;grid-row:1}
html[data-skin="aurora"] #lux-greet::before{content:'';width:10px;height:10px;border-radius:50%;background:var(--k-grad);box-shadow:0 0 0 4px rgba(123,92,255,.12)}
html[data-skin="aurora"] #page-title{grid-column:1;grid-row:2;font:900 32px var(--k-fh);background:var(--k-grad);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;line-height:1.4}
html[data-skin="aurora"] #kvchip{grid-column:2;grid-row:1/3}
html[data-skin="aurora"] #btn-logout{grid-column:3;grid-row:1/3}

/* هیرو رنگین */
html[data-skin="aurora"] #sec-dash .hero-in{padding:32px 34px;border:0;color:#fff;background:linear-gradient(120deg,#6d4cff 0%,#b44dff 40%,#ff5fa2 75%,#ffaa6b 100%);background-size:180% 180%;
  animation:gradShift 14s ease infinite;box-shadow:0 30px 60px -24px rgba(150,60,255,.6)}
html[data-skin="aurora"] #sec-dash .hero-in::before{content:'';position:absolute;inset:-40% -10% auto auto;width:420px;height:420px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.35),transparent 65%);opacity:1}
html[data-skin="aurora"] #sec-dash .hero-in .hero-t1,html[data-skin="aurora"] #sec-dash .hero-in .hero-t1 b{color:#fff}
html[data-skin="aurora"] #sec-dash .hero-in .hero-t2{color:rgba(255,255,255,.85)}
html[data-skin="aurora"] #sec-dash .hero-in .chip{background:rgba(255,255,255,.2);border-color:rgba(255,255,255,.4);color:#fff;backdrop-filter:blur(6px)}
html[data-skin="aurora"] .hero-logo{padding:3px;background:rgba(255,255,255,.6);box-shadow:0 14px 30px -10px rgba(60,20,120,.6)}
html[data-skin="aurora"] .hero-t1{font-size:28px;font-weight:900}

/* آمار با گرادیان‌های متفاوت */
html[data-skin="aurora"] #sec-dash .g-stats{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:18px;margin-top:20px!important}
html[data-skin="aurora"] .g-stats .stat{padding:22px 24px}
html[data-skin="aurora"] .stat .sic{width:50px;height:50px;border-radius:16px;color:#fff;background:var(--sg);box-shadow:0 10px 22px -8px var(--sgc)}
html[data-skin="aurora"] .stat .val,html[data-skin="aurora"] .stat.hl .val{font-size:40px;direction:ltr;text-align:right;margin-top:12px;background:var(--sg);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}
html[data-skin="aurora"] .g-stats .stat:nth-child(1){--sg:linear-gradient(135deg,#7b5cff,#c058ff);--sgc:rgba(123,92,255,.6)}
html[data-skin="aurora"] .g-stats .stat:nth-child(2){--sg:linear-gradient(135deg,#12c2a4,#5ce1c6);--sgc:rgba(18,194,164,.55)}
html[data-skin="aurora"] .g-stats .stat:nth-child(3){--sg:linear-gradient(135deg,#ff5fa2,#ff9a8b);--sgc:rgba(255,95,162,.55)}
html[data-skin="aurora"] .g-stats .stat:nth-child(4){--sg:linear-gradient(135deg,#3b82f6,#7cc4ff);--sgc:rgba(59,130,246,.55)}
html[data-skin="aurora"] .g-stats .stat:nth-child(5){--sg:linear-gradient(135deg,#ff9f43,#ffcf5c);--sgc:rgba(255,159,67,.55)}
html[data-skin="aurora"] .g-stats .stat:nth-child(6){--sg:linear-gradient(135deg,#a855f7,#ec4899);--sgc:rgba(168,85,247,.55)}

/* جدول */
html[data-skin="aurora"] table{border-collapse:separate;border-spacing:0 10px}
html[data-skin="aurora"] td{background:rgba(255,255,255,.72);border:0;padding:14px 16px;backdrop-filter:blur(8px)}
html[data-skin="aurora"] tbody td:first-child{border-radius:0 20px 20px 0}
html[data-skin="aurora"] tbody td:last-child{border-radius:20px 0 0 20px}
html[data-skin="aurora"] tbody tr{filter:drop-shadow(0 10px 18px rgba(70,50,170,.1));transition:translate .3s}
html[data-skin="aurora"] tbody tr:hover{translate:-4px 0}
html[data-skin="aurora"] tbody tr:hover td{background:#fff}
html[data-skin="aurora"] .uav{width:44px;height:44px;border-radius:15px;color:#fff;background:var(--k-grad);box-shadow:0 8px 18px -6px rgba(140,70,255,.6)}
html[data-skin="aurora"] .btn{border-radius:16px}
html[data-skin="aurora"] .btn.icon{border-radius:14px}

/* ورود */
html[data-skin="aurora"] .scene{padding:30px 16px}
html[data-skin="aurora"] .card3d{width:440px;padding:46px 40px 32px;border-radius:36px;background:linear-gradient(160deg,rgba(255,255,255,.75),rgba(255,255,255,.45)) padding-box,var(--k-conic) border-box;
  border:2px solid transparent;backdrop-filter:blur(26px) saturate(1.8);-webkit-backdrop-filter:blur(26px) saturate(1.8);box-shadow:0 60px 110px -40px rgba(80,40,200,.55)}
html[data-skin="aurora"] .halo{width:120px;height:120px;margin-bottom:20px}
html[data-skin="aurora"] .halo::before{content:'';position:absolute;inset:-8px;border-radius:50%;border:0;opacity:1;z-index:0;background:var(--k-conic);animation:luxSpin 6s linear infinite;filter:blur(1px)}
html[data-skin="aurora"] .halo::after{content:'';position:absolute;inset:-40px;border-radius:50%;border:0;opacity:1;z-index:-1;background:radial-gradient(circle,rgba(192,88,255,.35),transparent 65%);-webkit-mask:none;mask:none}
html[data-skin="aurora"] .halo img{position:relative;z-index:1;box-shadow:0 0 0 4px #fff}
html[data-skin="aurora"] .brand{font:800 50px var(--k-fn);letter-spacing:10px;padding-left:10px;background:var(--k-grad);background-size:200% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent;animation:luxShimmer 6s linear infinite alternate}
html[data-skin="aurora"] #btn-login{padding:15px;font-size:16px;border-radius:18px}

@media (max-width:900px){
 html[data-skin="aurora"] aside{left:10px!important;right:10px!important;top:auto!important;bottom:calc(10px + env(safe-area-inset-bottom))!important;width:auto!important;padding:6px!important;border-radius:26px!important;
   background:rgba(255,255,255,.7)!important;backdrop-filter:blur(24px) saturate(1.8)!important;-webkit-backdrop-filter:blur(24px) saturate(1.8)!important;border:1px solid #fff!important}
 html[data-skin="aurora"] aside:hover{width:auto!important}
 html[data-skin="aurora"] .nav button{height:58px;padding:0!important;gap:3px!important;border-radius:20px!important;color:#666b8f}
 html[data-skin="aurora"] .nav button span.txt{opacity:1;font-size:10px!important}
 html[data-skin="aurora"] .nav button.act{color:#fff!important}
 html[data-skin="aurora"] .lux-ind{border-radius:20px!important}
 html[data-skin="aurora"] .nav .cnt{top:2px!important;left:auto!important;right:6px;margin:0!important}
 html[data-skin="aurora"] main{margin-left:0;padding:12px 12px 110px!important}
 html[data-skin="aurora"] .topbar{padding:14px 16px;border-radius:22px;grid-template-columns:1fr auto}
 html[data-skin="aurora"] #kvchip{grid-column:2;grid-row:1}
 html[data-skin="aurora"] #btn-logout{grid-column:2;grid-row:2}
 html[data-skin="aurora"] #page-title{font-size:26px}
 html[data-skin="aurora"] #sec-dash .g-stats{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px}
 html[data-skin="aurora"] .stat .val,html[data-skin="aurora"] .stat.hl .val{font-size:28px}
 html[data-skin="aurora"] .card3d{padding:38px 22px 26px}
}

/* ═══════════ GOD · PERSIA — فیروزه و کاشی ═══════════ */
html[data-skin="persia"]{
  --k-rgb:29,53,119; --k-bg:#f7f0e1; --k-ink:#1b2444; --k-mut:#6a6550; --k-mut2:#a09a84;
  --k-acc:#1d3577; --k-acc2:#12a19b; --k-acc-d:#1d3577; --k-soft:rgba(18,161,155,.1);
  --k-grad:linear-gradient(90deg,#12a19b,#1d3577);
  --k-conic:conic-gradient(from 0deg,#d4a24c,#12a19b,#1d3577,#d4a24c);
  --k-line:rgba(200,150,62,.25); --k-line2:rgba(200,150,62,.5);
  --k-card:#fffcf4; --k-card-b:1px solid rgba(200,150,62,.5); --k-card2:#fffdf8;
  --k-shadow:0 0 0 4px #fffcf4,0 0 0 5px rgba(29,53,119,.2),0 22px 40px -24px rgba(20,40,94,.4);
  --k-shadow-h:0 0 0 4px #fffcf4,0 0 0 5px rgba(18,161,155,.5),0 28px 48px -24px rgba(20,40,94,.5);
  --k-r:18px; --k-r-sm:14px; --k-r-in:12px;
  --k-fh:'Lalezar','Vazirmatn',sans-serif; --k-fn:'Vazirmatn',sans-serif;
  --k-btn-bg:linear-gradient(180deg,#25428f,#1a2f6b); --k-btn-fg:#f6d58e; --k-btn-b:1px solid #c8963e;
  --k-btn-sh:0 8px 18px -10px rgba(20,40,94,.8),inset 0 1px 0 rgba(255,255,255,.15); --k-btn-sh-h:0 12px 24px -10px rgba(18,161,155,.7),inset 0 1px 0 rgba(255,255,255,.2);
  --k-ghost-bg:#fffcf4; --k-ghost-fg:#1d3577; --k-ghost-b:1px solid rgba(29,53,119,.35); --k-ghost-sh:none;
  --k-danger-b:1px solid #8f2a1f; --k-danger-sh:0 8px 18px -10px rgba(143,42,31,.7);
  --k-in-bg:#fffdf8; --k-in-b:1px solid rgba(200,150,62,.45); --k-focus:0 0 0 3px rgba(18,161,155,.22);
  --k-mask:rgba(20,30,60,.35); --k-modal:#fffcf4; --k-modal-sh:0 0 0 6px #fffcf4,0 0 0 7px rgba(200,150,62,.6),0 50px 100px -30px rgba(20,30,70,.6);
}
html[data-skin="persia"] body::before{content:'';position:fixed;inset:0;z-index:-2;pointer-events:none;opacity:1;background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'><g fill='none' stroke='%231d3577' stroke-width='.9' stroke-opacity='.10'><polygon points='50.0,20.0 56.9,33.4 71.2,28.8 66.6,43.1 80.0,50.0 66.6,56.9 71.2,71.2 56.9,66.6 50.0,80.0 43.1,66.6 28.8,71.2 33.4,56.9 20.0,50.0 33.4,43.1 28.8,28.8 43.1,33.4'/><polygon points='0.0,-30.0 6.9,-16.6 21.2,-21.2 16.6,-6.9 30.0,0.0 16.6,6.9 21.2,21.2 6.9,16.6 0.0,30.0 -6.9,16.6 -21.2,21.2 -16.6,6.9 -30.0,0.0 -16.6,-6.9 -21.2,-21.2 -6.9,-16.6'/><polygon points='100.0,-30.0 106.9,-16.6 121.2,-21.2 116.6,-6.9 130.0,0.0 116.6,6.9 121.2,21.2 106.9,16.6 100.0,30.0 93.1,16.6 78.8,21.2 83.4,6.9 70.0,0.0 83.4,-6.9 78.8,-21.2 93.1,-16.6'/><polygon points='0.0,70.0 6.9,83.4 21.2,78.8 16.6,93.1 30.0,100.0 16.6,106.9 21.2,121.2 6.9,116.6 0.0,130.0 -6.9,116.6 -21.2,121.2 -16.6,106.9 -30.0,100.0 -16.6,93.1 -21.2,78.8 -6.9,83.4'/><polygon points='100.0,70.0 106.9,83.4 121.2,78.8 116.6,93.1 130.0,100.0 116.6,106.9 121.2,121.2 106.9,116.6 100.0,130.0 93.1,116.6 78.8,121.2 83.4,106.9 70.0,100.0 83.4,93.1 78.8,78.8 93.1,83.4'/><polygon points='50.0,36.0 54.9,38.1 59.9,40.1 61.9,45.1 64.0,50.0 61.9,54.9 59.9,59.9 54.9,61.9 50.0,64.0 45.1,61.9 40.1,59.9 38.1,54.9 36.0,50.0 38.1,45.1 40.1,40.1 45.1,38.1'/><path d='M50 20 L50 0 M50 80 L50 100 M20 50 L0 50 M80 50 L100 50 M71 29 L100 0 M29 29 L0 0 M71 71 L100 100 M29 71 L0 100'/></g></svg>") repeat 0 0/132px 132px}
html[data-skin="persia"] body::after{content:'';position:fixed;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(ellipse at 50% 40%,transparent 40%,rgba(160,120,50,.12) 100%)}
html[data-skin="persia"] #lux-bg{background:linear-gradient(180deg,#faf5ea,#f3ead6)}
html[data-skin="persia"] .lux-blob{filter:blur(90px);opacity:.35}
html[data-skin="persia"] .lux-blob.b1{width:500px;height:500px;top:-160px;left:20%;background:#7fd6cf;--d:30px;animation:luxFloat1 30s ease-in-out infinite}
html[data-skin="persia"] .lux-blob.b2{width:460px;height:460px;bottom:-180px;left:-80px;background:#e8c27a;--d:-25px;animation:luxFloat2 34s ease-in-out infinite}
html[data-skin="persia"] .lux-blob.b3{display:none}
html[data-skin="persia"] .lux-blob.b4{display:none}

/* سایدبار محرابی */
html[data-skin="persia"] .app{display:block;min-height:100vh}
html[data-skin="persia"] aside{position:fixed;z-index:60;right:20px;top:20px;bottom:20px;height:auto;width:250px;padding:30px 18px 22px;gap:8px;border:0;overflow:hidden auto;
  border-radius:125px 125px 24px 24px;background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'><g fill='none' stroke='%23d4a24c' stroke-width='.9' stroke-opacity='.32'><polygon points='50.0,20.0 56.9,33.4 71.2,28.8 66.6,43.1 80.0,50.0 66.6,56.9 71.2,71.2 56.9,66.6 50.0,80.0 43.1,66.6 28.8,71.2 33.4,56.9 20.0,50.0 33.4,43.1 28.8,28.8 43.1,33.4'/><polygon points='0.0,-30.0 6.9,-16.6 21.2,-21.2 16.6,-6.9 30.0,0.0 16.6,6.9 21.2,21.2 6.9,16.6 0.0,30.0 -6.9,16.6 -21.2,21.2 -16.6,6.9 -30.0,0.0 -16.6,-6.9 -21.2,-21.2 -6.9,-16.6'/><polygon points='100.0,-30.0 106.9,-16.6 121.2,-21.2 116.6,-6.9 130.0,0.0 116.6,6.9 121.2,21.2 106.9,16.6 100.0,30.0 93.1,16.6 78.8,21.2 83.4,6.9 70.0,0.0 83.4,-6.9 78.8,-21.2 93.1,-16.6'/><polygon points='0.0,70.0 6.9,83.4 21.2,78.8 16.6,93.1 30.0,100.0 16.6,106.9 21.2,121.2 6.9,116.6 0.0,130.0 -6.9,116.6 -21.2,121.2 -16.6,106.9 -30.0,100.0 -16.6,93.1 -21.2,78.8 -6.9,83.4'/><polygon points='100.0,70.0 106.9,83.4 121.2,78.8 116.6,93.1 130.0,100.0 116.6,106.9 121.2,121.2 106.9,116.6 100.0,130.0 93.1,116.6 78.8,121.2 83.4,106.9 70.0,100.0 83.4,93.1 78.8,78.8 93.1,83.4'/><polygon points='50.0,36.0 54.9,38.1 59.9,40.1 61.9,45.1 64.0,50.0 61.9,54.9 59.9,59.9 54.9,61.9 50.0,64.0 45.1,61.9 40.1,59.9 38.1,54.9 36.0,50.0 38.1,45.1 40.1,40.1 45.1,38.1'/><path d='M50 20 L50 0 M50 80 L50 100 M20 50 L0 50 M80 50 L100 50 M71 29 L100 0 M29 29 L0 0 M71 71 L100 100 M29 71 L0 100'/></g></svg>") repeat center/110px 110px,linear-gradient(180deg,#22408a 0%,#172c63 60%,#122352 100%);
  box-shadow:inset 0 0 0 7px #1b336f,inset 0 0 0 8.5px #d4a24c,inset 0 0 0 13px #1b336f,inset 0 0 0 14px rgba(212,162,76,.45),0 30px 60px -22px rgba(20,40,94,.6);
  backdrop-filter:none;scrollbar-width:none}
html[data-skin="persia"] .side-brand{flex-direction:column;text-align:center;gap:8px;padding:8px 0 18px;margin-bottom:6px;position:relative}
html[data-skin="persia"] .side-brand::after{content:'';position:absolute;bottom:0;left:16px;right:16px;height:12px;background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='14' viewBox='0 0 220 14'><path d='M4 7 H84 M136 7 H216' stroke='%23c8963e' stroke-width='1.2'/><path d='M110 0 L117 7 L110 14 L103 7Z' fill='%2312a19b'/><path d='M96 7 L100 3 L104 7 L100 11Z M116 7 L120 3 L124 7 L120 11Z' fill='%23c8963e'/><circle cx='90' cy='7' r='1.6' fill='%23c8963e'/><circle cx='130' cy='7' r='1.6' fill='%23c8963e'/></svg>") no-repeat center/auto 12px}
html[data-skin="persia"] .side-brand img{width:86px;height:86px;padding:3px;background:conic-gradient(#d4a24c,#f6d58e,#12a19b,#d4a24c);box-shadow:0 0 0 5px rgba(23,44,99,.9),0 0 30px rgba(18,161,155,.45)}
html[data-skin="persia"] .side-brand .nm{font:400 32px var(--k-fh);letter-spacing:4px;color:#f6d58e;text-shadow:0 2px 0 #0f1d45}
html[data-skin="persia"] .side-brand .tg{color:#9fe3dd;font-size:11.5px}
html[data-skin="persia"] .nav{gap:5px;position:relative}
html[data-skin="persia"] .nav button{padding:12px 16px;border-radius:14px;color:#cdd6f3;font-weight:700;background:transparent}
html[data-skin="persia"] .nav button svg{width:21px;height:21px}
html[data-skin="persia"] .nav button:hover{background:rgba(255,255,255,.07);color:#fff}
html[data-skin="persia"] .nav button.act{color:#fff;background:linear-gradient(90deg,#0fa39c,#14807e)}
html[data-skin="persia"] .lux-ind{border-radius:14px;background:linear-gradient(90deg,#14b0a8,#0e7f7c);box-shadow:inset 0 0 0 1px #d4a24c,0 8px 20px -8px rgba(18,161,155,.8)}
html[data-skin="persia"] .nav .cnt{background:#d4a24c;color:#172c63;border:0;font-weight:800;z-index:2;position:relative}

html[data-skin="persia"] main{margin-right:290px;padding:28px 40px 44px 36px}
html[data-skin="persia"] .topbar{display:flex;flex-direction:column;align-items:center;gap:6px;margin-bottom:30px;position:relative;padding-top:6px}
html[data-skin="persia"] .topbar .sp{display:none}
html[data-skin="persia"] #kvchip{position:absolute;top:8px;left:100px}
html[data-skin="persia"] #btn-logout{position:absolute;top:4px;left:0}
html[data-skin="persia"] #lux-greet{justify-content:center}
html[data-skin="persia"] #lux-greet b{color:#12807b}
html[data-skin="persia"] #page-title{font:400 42px var(--k-fh);color:#1d3577;line-height:1.35;letter-spacing:0}
html[data-skin="persia"] #page-title::after{content:'';display:block;width:220px;height:14px;margin:6px auto 0;background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='14' viewBox='0 0 220 14'><path d='M4 7 H84 M136 7 H216' stroke='%23c8963e' stroke-width='1.2'/><path d='M110 0 L117 7 L110 14 L103 7Z' fill='%2312a19b'/><path d='M96 7 L100 3 L104 7 L100 11Z M116 7 L120 3 L124 7 L120 11Z' fill='%23c8963e'/><circle cx='90' cy='7' r='1.6' fill='%23c8963e'/><circle cx='130' cy='7' r='1.6' fill='%23c8963e'/></svg>") no-repeat center/auto 14px}

/* کارت با نوار کاشی */
html[data-skin="persia"] .panel-card::before,html[data-skin="persia"] .gq-tile::before{content:'';position:absolute;top:0;left:0;right:0;height:9px;background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='18' height='9' viewBox='0 0 18 9'><rect width='18' height='9' fill='%231d3577'/><path d='M9 0 L13.5 4.5 L9 9 L4.5 4.5Z' fill='%2312a19b'/><circle cx='0' cy='4.5' r='1.6' fill='%23d4a24c'/><circle cx='18' cy='4.5' r='1.6' fill='%23d4a24c'/><circle cx='9' cy='4.5' r='1.1' fill='%23f6d58e'/></svg>") repeat-x 0 0/18px 9px;border-radius:0;opacity:1;inset:0 0 auto 0;padding:0;-webkit-mask:none;mask:none}
html[data-skin="persia"] .panel-card{padding-top:30px}
html[data-skin="persia"] .panel-card h2 .hic{border-radius:10px;background:#12a19b;color:#fff;clip-path:polygon(30% 0,70% 0,100% 30%,100% 70%,70% 100%,30% 100%,0 70%,0 30%)}

/* هیرو لاجوردی */
html[data-skin="persia"] #sec-dash .hero-in{padding:34px 36px;border:0;color:#fff;background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'><g fill='none' stroke='%23d4a24c' stroke-width='.9' stroke-opacity='.32'><polygon points='50.0,20.0 56.9,33.4 71.2,28.8 66.6,43.1 80.0,50.0 66.6,56.9 71.2,71.2 56.9,66.6 50.0,80.0 43.1,66.6 28.8,71.2 33.4,56.9 20.0,50.0 33.4,43.1 28.8,28.8 43.1,33.4'/><polygon points='0.0,-30.0 6.9,-16.6 21.2,-21.2 16.6,-6.9 30.0,0.0 16.6,6.9 21.2,21.2 6.9,16.6 0.0,30.0 -6.9,16.6 -21.2,21.2 -16.6,6.9 -30.0,0.0 -16.6,-6.9 -21.2,-21.2 -6.9,-16.6'/><polygon points='100.0,-30.0 106.9,-16.6 121.2,-21.2 116.6,-6.9 130.0,0.0 116.6,6.9 121.2,21.2 106.9,16.6 100.0,30.0 93.1,16.6 78.8,21.2 83.4,6.9 70.0,0.0 83.4,-6.9 78.8,-21.2 93.1,-16.6'/><polygon points='0.0,70.0 6.9,83.4 21.2,78.8 16.6,93.1 30.0,100.0 16.6,106.9 21.2,121.2 6.9,116.6 0.0,130.0 -6.9,116.6 -21.2,121.2 -16.6,106.9 -30.0,100.0 -16.6,93.1 -21.2,78.8 -6.9,83.4'/><polygon points='100.0,70.0 106.9,83.4 121.2,78.8 116.6,93.1 130.0,100.0 116.6,106.9 121.2,121.2 106.9,116.6 100.0,130.0 93.1,116.6 78.8,121.2 83.4,106.9 70.0,100.0 83.4,93.1 78.8,78.8 93.1,83.4'/><polygon points='50.0,36.0 54.9,38.1 59.9,40.1 61.9,45.1 64.0,50.0 61.9,54.9 59.9,59.9 54.9,61.9 50.0,64.0 45.1,61.9 40.1,59.9 38.1,54.9 36.0,50.0 38.1,45.1 40.1,40.1 45.1,38.1'/><path d='M50 20 L50 0 M50 80 L50 100 M20 50 L0 50 M80 50 L100 50 M71 29 L100 0 M29 29 L0 0 M71 71 L100 100 M29 71 L0 100'/></g></svg>") repeat center/110px 110px,linear-gradient(120deg,#22408a,#152a60);
  box-shadow:inset 0 0 0 6px #1b336f,inset 0 0 0 7.5px #d4a24c,0 26px 50px -24px rgba(20,40,94,.7)}
html[data-skin="persia"] #sec-dash .hero-in::before{content:none}
html[data-skin="persia"] #sec-dash .hero-in .hero-t1{color:#f6d58e;font-size:32px;font-weight:400}
html[data-skin="persia"] #sec-dash .hero-in .hero-t1 b{color:#9fe3dd}
html[data-skin="persia"] #sec-dash .hero-in .hero-t2{color:#cdd6f3}
html[data-skin="persia"] #sec-dash .hero-in .chip{background:rgba(255,255,255,.1);border-color:rgba(212,162,76,.6);color:#f6e7c4}
html[data-skin="persia"] .hero-logo{border-radius:999px 999px 16px 16px;padding:3px;background:#d4a24c;box-shadow:0 14px 28px -10px rgba(0,0,0,.6)}

/* آمار محرابی */
html[data-skin="persia"] #sec-dash .g-stats{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:20px;margin-top:22px!important}
html[data-skin="persia"] .g-stats .stat{border-radius:90px 90px 18px 18px;padding:26px 20px 22px;text-align:center}
html[data-skin="persia"] .stat .stat-top{flex-direction:column;justify-content:center;gap:10px}
html[data-skin="persia"] .stat .sic{width:54px;height:54px;border-radius:0;color:#fff;background:linear-gradient(135deg,#14b0a8,#0e7f7c);
  clip-path:polygon(50% 0,64% 15%,85% 15%,85% 36%,100% 50%,85% 64%,85% 85%,64% 85%,50% 100%,36% 85%,15% 85%,15% 64%,0 50%,15% 36%,15% 15%,36% 15%)}
html[data-skin="persia"] .g-stats .stat:nth-child(even) .sic{background:linear-gradient(135deg,#2a4ea3,#1d3577)}
html[data-skin="persia"] .g-stats .stat:nth-child(3n) .sic{background:linear-gradient(135deg,#d9a54a,#b07b25)}
html[data-skin="persia"] .stat .lbl{font-weight:800}
html[data-skin="persia"] .stat .val,html[data-skin="persia"] .stat.hl .val{font-size:36px;color:#1d3577;margin-top:8px;text-align:center}
html[data-skin="persia"] .stat .sub{text-align:center}

/* جدول */
html[data-skin="persia"] table{border-collapse:separate;border-spacing:0}
html[data-skin="persia"] th{background:#1d3577;color:#f6d58e;padding:13px 16px;font-size:12.5px}
html[data-skin="persia"] thead th:first-child{border-radius:0 14px 0 0}
html[data-skin="persia"] thead th:last-child{border-radius:14px 0 0 0}
html[data-skin="persia"] td{background:#fffcf4;border:0;border-bottom:1px dashed rgba(200,150,62,.45);padding:14px 16px}
html[data-skin="persia"] tbody tr:nth-child(even) td{background:#fbf5e6}
html[data-skin="persia"] tbody tr:hover td{background:rgba(18,161,155,.08)}
html[data-skin="persia"] .tblwrap{border:1px solid rgba(200,150,62,.5);border-radius:16px;padding:0;background:#fffcf4;box-shadow:0 0 0 4px #fffcf4,0 0 0 5px rgba(29,53,119,.2)}
html[data-skin="persia"] .uav{width:44px;height:44px;border-radius:0;color:#fff;font-family:var(--k-fh);font-weight:400;font-size:20px;background:linear-gradient(135deg,#14b0a8,#1d3577);
  clip-path:polygon(30% 0,70% 0,100% 30%,100% 70%,70% 100%,30% 100%,0 70%,0 30%)}
html[data-skin="persia"] .btn{border-radius:12px}

/* ورود محرابی */
html[data-skin="persia"] .scene{padding:30px 16px}
html[data-skin="persia"] .card3d{width:440px;padding:70px 40px 32px;border-radius:230px 230px 26px 26px;background:#fffcf4;border:1px solid #d4a24c;
  box-shadow:0 0 0 7px #fffcf4,0 0 0 8.5px #1d3577,0 0 0 12px #fffcf4,0 0 0 13px rgba(212,162,76,.7),0 60px 110px -40px rgba(20,40,94,.6)}
html[data-skin="persia"] .card3d::after{content:'';position:absolute;top:0;left:0;right:0;height:120px;border-radius:230px 230px 0 0;background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'><g fill='none' stroke='%231d3577' stroke-width='.9' stroke-opacity='.10'><polygon points='50.0,20.0 56.9,33.4 71.2,28.8 66.6,43.1 80.0,50.0 66.6,56.9 71.2,71.2 56.9,66.6 50.0,80.0 43.1,66.6 28.8,71.2 33.4,56.9 20.0,50.0 33.4,43.1 28.8,28.8 43.1,33.4'/><polygon points='0.0,-30.0 6.9,-16.6 21.2,-21.2 16.6,-6.9 30.0,0.0 16.6,6.9 21.2,21.2 6.9,16.6 0.0,30.0 -6.9,16.6 -21.2,21.2 -16.6,6.9 -30.0,0.0 -16.6,-6.9 -21.2,-21.2 -6.9,-16.6'/><polygon points='100.0,-30.0 106.9,-16.6 121.2,-21.2 116.6,-6.9 130.0,0.0 116.6,6.9 121.2,21.2 106.9,16.6 100.0,30.0 93.1,16.6 78.8,21.2 83.4,6.9 70.0,0.0 83.4,-6.9 78.8,-21.2 93.1,-16.6'/><polygon points='0.0,70.0 6.9,83.4 21.2,78.8 16.6,93.1 30.0,100.0 16.6,106.9 21.2,121.2 6.9,116.6 0.0,130.0 -6.9,116.6 -21.2,121.2 -16.6,106.9 -30.0,100.0 -16.6,93.1 -21.2,78.8 -6.9,83.4'/><polygon points='100.0,70.0 106.9,83.4 121.2,78.8 116.6,93.1 130.0,100.0 116.6,106.9 121.2,121.2 106.9,116.6 100.0,130.0 93.1,116.6 78.8,121.2 83.4,106.9 70.0,100.0 83.4,93.1 78.8,78.8 93.1,83.4'/><polygon points='50.0,36.0 54.9,38.1 59.9,40.1 61.9,45.1 64.0,50.0 61.9,54.9 59.9,59.9 54.9,61.9 50.0,64.0 45.1,61.9 40.1,59.9 38.1,54.9 36.0,50.0 38.1,45.1 40.1,40.1 45.1,38.1'/><path d='M50 20 L50 0 M50 80 L50 100 M20 50 L0 50 M80 50 L100 50 M71 29 L100 0 M29 29 L0 0 M71 71 L100 100 M29 71 L0 100'/></g></svg>") repeat center/90px 90px;opacity:.7;pointer-events:none;
  -webkit-mask:linear-gradient(#000,transparent);mask:linear-gradient(#000,transparent)}
html[data-skin="persia"] .halo{width:120px;height:120px;margin-bottom:18px;z-index:1}
html[data-skin="persia"] .halo::before{content:'';position:absolute;inset:-9px;border-radius:50%;border:0;opacity:1;z-index:0;background:var(--k-conic);animation:luxSpin 12s linear infinite;
  -webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 2.5px));mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 2.5px))}
html[data-skin="persia"] .halo::after{content:none}
html[data-skin="persia"] .halo img{box-shadow:0 0 0 4px #fffcf4,0 18px 34px -12px rgba(20,40,94,.6)}
html[data-skin="persia"] .brand{font:400 56px var(--k-fh);letter-spacing:8px;padding-left:8px;color:#1d3577;text-shadow:0 3px 0 #d4a24c}
html[data-skin="persia"] .brand-sub{font-weight:700;margin:4px 0 26px}
html[data-skin="persia"] #btn-login{padding:15px;font-size:16px}

@media (max-width:900px){
 html[data-skin="persia"] aside{left:0!important;right:0!important;top:auto!important;bottom:0!important;width:100%!important;padding:8px 6px calc(8px + env(safe-area-inset-bottom))!important;border-radius:24px 24px 0 0!important;
   background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'><g fill='none' stroke='%23d4a24c' stroke-width='.9' stroke-opacity='.32'><polygon points='50.0,20.0 56.9,33.4 71.2,28.8 66.6,43.1 80.0,50.0 66.6,56.9 71.2,71.2 56.9,66.6 50.0,80.0 43.1,66.6 28.8,71.2 33.4,56.9 20.0,50.0 33.4,43.1 28.8,28.8 43.1,33.4'/><polygon points='0.0,-30.0 6.9,-16.6 21.2,-21.2 16.6,-6.9 30.0,0.0 16.6,6.9 21.2,21.2 6.9,16.6 0.0,30.0 -6.9,16.6 -21.2,21.2 -16.6,6.9 -30.0,0.0 -16.6,-6.9 -21.2,-21.2 -6.9,-16.6'/><polygon points='100.0,-30.0 106.9,-16.6 121.2,-21.2 116.6,-6.9 130.0,0.0 116.6,6.9 121.2,21.2 106.9,16.6 100.0,30.0 93.1,16.6 78.8,21.2 83.4,6.9 70.0,0.0 83.4,-6.9 78.8,-21.2 93.1,-16.6'/><polygon points='0.0,70.0 6.9,83.4 21.2,78.8 16.6,93.1 30.0,100.0 16.6,106.9 21.2,121.2 6.9,116.6 0.0,130.0 -6.9,116.6 -21.2,121.2 -16.6,106.9 -30.0,100.0 -16.6,93.1 -21.2,78.8 -6.9,83.4'/><polygon points='100.0,70.0 106.9,83.4 121.2,78.8 116.6,93.1 130.0,100.0 116.6,106.9 121.2,121.2 106.9,116.6 100.0,130.0 93.1,116.6 78.8,121.2 83.4,106.9 70.0,100.0 83.4,93.1 78.8,78.8 93.1,83.4'/><polygon points='50.0,36.0 54.9,38.1 59.9,40.1 61.9,45.1 64.0,50.0 61.9,54.9 59.9,59.9 54.9,61.9 50.0,64.0 45.1,61.9 40.1,59.9 38.1,54.9 36.0,50.0 38.1,45.1 40.1,40.1 45.1,38.1'/><path d='M50 20 L50 0 M50 80 L50 100 M20 50 L0 50 M80 50 L100 50 M71 29 L100 0 M29 29 L0 0 M71 71 L100 100 M29 71 L0 100'/></g></svg>") repeat center/90px 90px,linear-gradient(180deg,#22408a,#152a60)!important;box-shadow:inset 0 2px 0 #d4a24c,0 -10px 30px -10px rgba(20,40,94,.5)!important;overflow:visible!important}
 html[data-skin="persia"] .nav button{padding:7px 2px!important;color:#cdd6f3;border-radius:14px!important}
 html[data-skin="persia"] .nav .cnt{position:absolute!important;top:1px!important;left:50%!important;margin:0 0 0 8px!important}
 html[data-skin="persia"] main{margin-right:0;padding:14px 13px 104px!important}
 html[data-skin="persia"] #kvchip{position:absolute;top:6px;right:0;left:auto}
 html[data-skin="persia"] #btn-logout{position:absolute;top:0;left:0}
 html[data-skin="persia"] .topbar{align-items:flex-start;padding-top:46px}
 html[data-skin="persia"] #page-title{font-size:32px}
 html[data-skin="persia"] #page-title::after{margin:4px 0 0}
 html[data-skin="persia"] #lux-greet{justify-content:flex-start}
 html[data-skin="persia"] #sec-dash .g-stats{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:14px}
 html[data-skin="persia"] .g-stats .stat{border-radius:70px 70px 16px 16px}
 html[data-skin="persia"] .stat .val,html[data-skin="persia"] .stat.hl .val{font-size:26px}
 html[data-skin="persia"] .card3d{padding:64px 22px 26px;border-radius:200px 200px 24px 24px}
}

/* ═══════════ GOD · POP — نئوبروتال رنگی ═══════════ */
html[data-skin="pop"]{
  --k-rgb:17,17,17; --k-bg:#fff3d9; --k-ink:#111; --k-mut:#4a4538; --k-mut2:#8a8270;
  --k-acc:#4d7cff; --k-acc2:#ff6b9a; --k-acc-d:#111; --k-soft:#fff0b8;
  --k-grad:linear-gradient(90deg,#4d7cff,#4d7cff);
  --k-conic:conic-gradient(#ffd23f,#ff6b9a,#4d7cff,#2ed47a,#ffd23f);
  --k-line:rgba(17,17,17,.18); --k-line2:#111;
  --k-card:#fff; --k-card-b:3px solid #111; --k-card2:#fff;
  --k-shadow:6px 6px 0 #111; --k-shadow-h:9px 9px 0 #111;
  --k-r:16px; --k-r-sm:12px; --k-r-in:12px;
  --k-fh:'Vazirmatn',sans-serif; --k-fn:'Space Grotesk','Vazirmatn',sans-serif;
  --k-btn-bg:#ffd23f; --k-btn-fg:#111; --k-btn-b:3px solid #111;
  --k-btn-sh:4px 4px 0 #111; --k-btn-sh-h:6px 6px 0 #111;
  --k-ghost-bg:#fff; --k-ghost-fg:#111; --k-ghost-b:3px solid #111; --k-ghost-sh:4px 4px 0 #111;
  --k-danger-b:3px solid #111; --k-danger-sh:4px 4px 0 #111;
  --k-in-bg:#fff; --k-in-b:3px solid #111; --k-in-bc:#111; --k-focus:4px 4px 0 #4d7cff;
  --k-mask:rgba(255,243,217,.75); --k-modal:#fff; --k-modal-sh:12px 12px 0 #111;
}
html[data-skin="pop"] body{background:radial-gradient(rgba(17,17,17,.16) 1.3px,transparent 1.6px) 0 0/22px 22px,#fff3d9!important}
html[data-skin="pop"] #lux-bg{background:transparent}
html[data-skin="pop"] .lux-blob{border:3px solid #111;box-shadow:6px 6px 0 #111;opacity:1}
html[data-skin="pop"] .lux-blob.b1{width:120px;height:120px;top:110px;left:-40px;background:#ffd23f;--d:26px;animation:luxFloat1 16s ease-in-out infinite}
html[data-skin="pop"] .lux-blob.b2{width:110px;height:110px;bottom:70px;right:-30px;border-radius:18px;background:#4d7cff;rotate:18deg;--d:-24px;animation:luxFloat2 19s ease-in-out infinite}
html[data-skin="pop"] .lux-blob.b3{width:90px;height:90px;top:46%;left:-36px;background:transparent;border-width:14px;border-color:#ff6b9a;box-shadow:none;--d:18px;animation:luxFloat3 22s ease-in-out infinite}
html[data-skin="pop"] .lux-blob.b4{width:120px;height:120px;top:12%;right:-46px;border:0;box-shadow:none;border-radius:0;background:#2ed47a;--d:-16px;
  clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%);animation:luxSpin 40s linear infinite}

/* هدر بالا با تب‌ها */
html[data-skin="pop"] .app{display:block;min-height:100vh}
html[data-skin="pop"] aside{position:sticky;top:14px;z-index:60;width:auto;height:auto;margin:14px 22px 0;padding:10px 14px;flex-direction:row;align-items:center;gap:18px;
  background:#ffd23f;border:3px solid #111;border-radius:20px;box-shadow:6px 6px 0 #111;backdrop-filter:none}
html[data-skin="pop"] .side-brand{padding:0;gap:10px;flex-shrink:0}
html[data-skin="pop"] .side-brand img{width:48px;height:48px;border:3px solid #111;box-shadow:3px 3px 0 #111}
html[data-skin="pop"] .side-brand .nm{font:700 24px var(--k-fn)!important;letter-spacing:2px;color:#111}
html[data-skin="pop"] .side-brand .tg{font-size:11px;color:#111;font-weight:700}
html[data-skin="pop"] .nav{flex-direction:row;flex:1;justify-content:flex-end;gap:6px;position:relative;flex-wrap:wrap}
html[data-skin="pop"] .nav button{padding:9px 14px;gap:8px;border-radius:12px;border:2.5px solid transparent;color:#111;font-weight:800;font-size:13.5px;background:transparent;transition:background .2s,border-color .2s,translate .2s}
html[data-skin="pop"] .nav button svg{width:20px;height:20px;stroke-width:2.4}
html[data-skin="pop"] .nav button:hover{background:#fff;border-color:#111;translate:0 -2px}
html[data-skin="pop"] .nav button.act{background:#111;color:#fff}
html[data-skin="pop"] .nav.lux-ind-on button.act{color:#fff}
html[data-skin="pop"] .lux-ind{border-radius:12px;background:#111;box-shadow:4px 4px 0 #ff6b9a;transition:left .45s cubic-bezier(.5,1.6,.4,1),top .45s cubic-bezier(.5,1.6,.4,1),width .45s,height .45s}
html[data-skin="pop"] .nav .cnt{background:#ff6b9a;color:#111;border:2px solid #111;font:700 11px var(--k-fn)!important;border-radius:8px;padding:0 6px;margin:0;position:relative;z-index:2}

html[data-skin="pop"] main{padding:30px 36px 50px}
html[data-skin="pop"] .topbar{display:flex;align-items:flex-end;flex-wrap:wrap;gap:12px;margin-bottom:28px}
html[data-skin="pop"] #lux-greet{order:-1;flex-basis:100%;width:max-content;max-width:max-content;background:#4d7cff;color:#fff;border:3px solid #111;border-radius:12px;padding:6px 14px;box-shadow:4px 4px 0 #111;rotate:-2deg;margin-bottom:6px}
html[data-skin="pop"] #lux-greet b{color:#ffd23f}
html[data-skin="pop"] #page-title{font:900 46px 'Vazirmatn',sans-serif;color:#111;line-height:1.3;padding:0 6px;
  background:linear-gradient(transparent 58%,#ff6b9a 58%,#ff6b9a 90%,transparent 90%);-webkit-box-decoration-break:clone;box-decoration-break:clone}
html[data-skin="pop"] .topbar .sp{display:block;flex:1}
html[data-skin="pop"] #kvchip{border:3px solid #111;box-shadow:3px 3px 0 #111;background:#fff;color:#111;font-weight:800}

/* کارت‌ها */
html[data-skin="pop"] .card:hover,html[data-skin="pop"] .panel-card:hover,html[data-skin="pop"] .gq-tile:hover{translate:-3px -3px}
html[data-skin="pop"] .panel-card h2{font-weight:900}
html[data-skin="pop"] .panel-card h2 .hic{border-radius:10px;background:#ffd23f;color:#111;border:2.5px solid #111;box-shadow:2px 2px 0 #111}
html[data-skin="pop"] .panel-card h2 .ln{height:3px;background:#111;border-radius:3px}

/* هیرو */
html[data-skin="pop"] #sec-dash .hero-in{padding:30px 34px;background:#ff8fb8;overflow:visible}
html[data-skin="pop"] #sec-dash .hero-in::before{content:'LIVE';position:absolute;top:-22px;left:30px;width:92px;height:92px;display:grid;place-items:center;font:700 18px var(--k-fn)!important;color:#111;
  background:#ffd23f;clip-path:polygon(50% 0,61% 13%,79% 7%,82% 25%,100% 30%,90% 46%,100% 62%,82% 69%,80% 88%,62% 82%,50% 100%,38% 82%,20% 88%,18% 69%,0 62%,10% 46%,0 30%,18% 25%,21% 7%,39% 13%);
  right:auto;bottom:auto;rotate:12deg;animation:luxSpin 30s linear infinite;opacity:1}
html[data-skin="pop"] .hero-t1{font-size:32px;font-weight:900;color:#111}
html[data-skin="pop"] .hero-t1 b{color:#111;background:#fff;padding:0 6px;border-radius:6px}
html[data-skin="pop"] .hero-t2{color:#2b2620}
html[data-skin="pop"] .hero-logo{border:3px solid #111;box-shadow:5px 5px 0 #111;border-radius:18px}
html[data-skin="pop"] #sec-dash .hero-in .chip{border:2.5px solid #111;background:#fff;color:#111;font-weight:800}

/* آمار رنگی کج */
html[data-skin="pop"] #sec-dash .g-stats{grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:22px;margin-top:24px!important}
html[data-skin="pop"] .g-stats .stat{padding:20px 22px;transition:rotate .3s,translate .3s,box-shadow .3s}
html[data-skin="pop"] .g-stats .stat:nth-child(1){background:#ffd23f;rotate:-1.2deg}
html[data-skin="pop"] .g-stats .stat:nth-child(2){background:#7ee0a5;rotate:.8deg}
html[data-skin="pop"] .g-stats .stat:nth-child(3){background:#ff9ec0;rotate:-.6deg}
html[data-skin="pop"] .g-stats .stat:nth-child(4){background:#8fb0ff;rotate:1deg}
html[data-skin="pop"] .g-stats .stat:nth-child(5){background:#ffb27a;rotate:-.9deg}
html[data-skin="pop"] .g-stats .stat:nth-child(6){background:#c6a8ff;rotate:.7deg}
html[data-skin="pop"] .g-stats .stat:hover{rotate:0deg}
html[data-skin="pop"] .stat .sic{width:46px;height:46px;border-radius:12px;background:#fff;color:#111;border:2.5px solid #111;box-shadow:3px 3px 0 #111}
html[data-skin="pop"] .stat .lbl{color:#111;font-weight:900}
html[data-skin="pop"] .stat .val,html[data-skin="pop"] .stat.hl .val{font:700 44px var(--k-fn)!important;color:#111;direction:ltr;text-align:right;margin-top:10px}
html[data-skin="pop"] .stat .sub{color:#2b2620;font-weight:700}
html[data-skin="pop"] .qbar,html[data-skin="pop"] .pb{height:12px;border:2.5px solid #111;background:#fff;border-radius:8px}
html[data-skin="pop"] .qbar i,html[data-skin="pop"] .pb i{background:#2ed47a!important;border-radius:0}

/* جدول */
html[data-skin="pop"] table{border-collapse:separate;border-spacing:0 12px}
html[data-skin="pop"] th{color:#111;font-weight:900}
html[data-skin="pop"] td{background:#fff;border:0;border-top:3px solid #111;border-bottom:3px solid #111;padding:13px 15px}
html[data-skin="pop"] tbody td:first-child{border-right:3px solid #111;border-radius:0 14px 14px 0}
html[data-skin="pop"] tbody td:last-child{border-left:3px solid #111;border-radius:14px 0 0 14px}
html[data-skin="pop"] tbody tr{filter:drop-shadow(5px 5px 0 #111);transition:translate .2s}
html[data-skin="pop"] tbody tr:hover{translate:-2px -2px}
html[data-skin="pop"] tbody tr:hover td{background:#fffbe6}
html[data-skin="pop"] .uav{width:44px;height:44px;border-radius:12px;background:#ffd23f;color:#111;border:2.5px solid #111;font:700 18px var(--k-fn)!important}
html[data-skin="pop"] tbody tr:nth-child(4n+2) .uav{background:#ff9ec0}
html[data-skin="pop"] tbody tr:nth-child(4n+3) .uav{background:#8fb0ff}
html[data-skin="pop"] tbody tr:nth-child(4n+4) .uav{background:#7ee0a5}
html[data-skin="pop"] .stt,html[data-skin="pop"] .conns,html[data-skin="pop"] .badge,html[data-skin="pop"] .chip{border-width:2px!important;border-style:solid;border-color:#111!important;font-weight:800}
html[data-skin="pop"] .btn{border-radius:12px;transition:translate .15s,box-shadow .15s}
html[data-skin="pop"] .btn:hover{translate:-2px -2px}
html[data-skin="pop"] .btn:active{translate:2px 2px;box-shadow:1px 1px 0 #111!important;transform:none}
html[data-skin="pop"] .btn:not(.ghost):not(.danger)::before,html[data-skin="pop"] .btn.danger::before{display:none}
html[data-skin="pop"] .btn.ghost.on{background:#ffd23f!important;border-color:#111!important;color:#111!important}
html[data-skin="pop"] .fgrp{border:2.5px solid #111;box-shadow:4px 4px 0 #111}
html[data-skin="pop"] .fgtitle{font-weight:900}
html[data-skin="pop"] .fnum{background:#ff6b9a;color:#111;border:2px solid #111}
html[data-skin="pop"] .notice,html[data-skin="pop"] .locknote,html[data-skin="pop"] .qbanner,html[data-skin="pop"] .warnb{background:#fff0b8;border:3px solid #111;box-shadow:4px 4px 0 #111;border-radius:14px}
html[data-skin="pop"] .modal{border:3px solid #111}
html[data-skin="pop"] .modal h3{font-weight:900}
html[data-skin="pop"] #toast{background:#111;color:#ffd23f;border:3px solid #ffd23f;border-radius:12px}
html[data-skin="pop"] body>div[style*="rgba(6,8,12"]>div[style*="background:#fff"]{border:3px solid #111!important;box-shadow:8px 8px 0 #111!important}

/* ورود */
html[data-skin="pop"] .scene{padding:30px 16px}
html[data-skin="pop"] .card3d{width:430px;padding:44px 38px 30px;border-radius:22px;background:#fff;border:3px solid #111;box-shadow:12px 12px 0 #111;rotate:-1deg}
html[data-skin="pop"] .halo{width:116px;height:116px;margin-bottom:20px}
html[data-skin="pop"] .halo::before{content:'';position:absolute;inset:-14px;border-radius:30% 70% 60% 40%/40% 40% 60% 60%;border:3px solid #111;opacity:1;z-index:0;background:#ffd23f;animation:luxSpin 14s linear infinite;-webkit-mask:none;mask:none}
html[data-skin="pop"] .halo::after{content:none}
html[data-skin="pop"] .halo img{position:relative;z-index:1;border:3px solid #111}
html[data-skin="pop"] .brand{font:700 62px var(--k-fn)!important;letter-spacing:6px;padding-left:6px;color:#111;text-shadow:4px 4px 0 #ff6b9a}
html[data-skin="pop"] .brand-sub{color:#111;font-weight:800}
html[data-skin="pop"] #btn-login{padding:15px;font-size:17px}

@media (max-width:900px){
 html[data-skin="pop"] aside{position:fixed!important;top:auto!important;left:10px!important;right:10px!important;bottom:calc(10px + env(safe-area-inset-bottom))!important;width:auto!important;margin:0!important;
   padding:6px!important;border-radius:18px!important;background:#ffd23f!important;border:3px solid #111!important;box-shadow:5px 5px 0 #111!important}
 html[data-skin="pop"] .nav{flex-wrap:nowrap;justify-content:space-around}
 html[data-skin="pop"] .nav button{padding:6px 2px!important;border-width:2px;font-size:10px!important}
 html[data-skin="pop"] .nav button:hover{translate:0 0;background:transparent;border-color:transparent}
 html[data-skin="pop"] .lux-ind{box-shadow:3px 3px 0 #ff6b9a}
 html[data-skin="pop"] .nav .cnt{position:absolute!important;top:0!important;left:50%!important;margin:0 0 0 8px!important}
 html[data-skin="pop"] main{padding:16px 14px 112px!important}
 html[data-skin="pop"] #page-title{font-size:34px}
 html[data-skin="pop"] #sec-dash .g-stats{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:14px}
 html[data-skin="pop"] .stat .val,html[data-skin="pop"] .stat.hl .val{font-size:28px!important}
 html[data-skin="pop"] #sec-dash .hero-in::before{width:70px;height:70px;font-size:14px!important;top:-16px;left:12px}
 html[data-skin="pop"] .lux-blob{scale:.7}
 html[data-skin="pop"] .card3d{padding:40px 22px 26px;rotate:0deg}
}
</style>
<script>try{var _sk=localStorage.getItem("god-skin"),_F={lux:["gh/rastikerdar/parastoo-font@v2.0.1/dist/font-face.css","npm/@fontsource/playfair-display@5/600.css","npm/@fontsource/playfair-display@5/700.css"],aurora:["npm/@fontsource/outfit@5/600.css","npm/@fontsource/outfit@5/800.css"],persia:["npm/@fontsource/lalezar@5/index.css"],pop:["npm/@fontsource/space-grotesk@5/700.css"]};if(_sk==="gold"||_F[_sk])document.documentElement.setAttribute("data-skin",_sk);if(_F[_sk]){_F[_sk].forEach(function(u){var l=document.createElement("link");l.rel="stylesheet";l.href="https://cdn.jsdelivr.net/"+u;document.head.appendChild(l);});}}catch(e){}</script>
<style id="god-css">${GOD_CSS_PANEL}</style>
</head>
<body>

<!-- ================= اسپرایت آیکون‌های SVG ================= -->
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<symbol id="i-users" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.4"/><path d="M2.8 19.5c.8-3.1 3.2-4.8 6.2-4.8s5.4 1.7 6.2 4.8"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.6c2.6.1 4.5 1.5 5.2 4.1"/></symbol>
<symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c1-3.6 3.9-5.6 7.5-5.6s6.5 2 7.5 5.6"/></symbol>
<symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>
<symbol id="i-act" viewBox="0 0 24 24"><path d="M3 12h4l2.5-7 4.5 14 2.5-7H21"/></symbol>
<symbol id="i-up" viewBox="0 0 24 24"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></symbol>
<symbol id="i-down" viewBox="0 0 24 24"><path d="M12 5v14M5.5 12.5 12 19l6.5-6.5"/></symbol>
<symbol id="i-chart" viewBox="0 0 24 24"><path d="M5 20v-9M12 20V4M19 20v-6"/></symbol>
<symbol id="i-db" viewBox="0 0 24 24"><ellipse cx="12" cy="5.5" rx="7.5" ry="2.8"/><path d="M4.5 5.5v13c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8v-13"/><path d="M4.5 12c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8"/></symbol>
<symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2.5"/></symbol>
<symbol id="i-zap" viewBox="0 0 24 24"><path d="M13 2.5 4.5 13.5h6L11 21.5l8.5-11h-6z"/></symbol>
<symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 2.8 4.5 5.6v5.2c0 4.6 3.1 8.3 7.5 10.4 4.4-2.1 7.5-5.8 7.5-10.4V5.6z"/></symbol>
<symbol id="i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.6 2.3 3.9 5.1 3.9 8.5s-1.3 6.2-3.9 8.5c-2.6-2.3-3.9-5.1-3.9-8.5s1.3-6.2 3.9-8.5z"/></symbol>
<symbol id="i-key" viewBox="0 0 24 24"><circle cx="7.5" cy="15.5" r="3.8"/><path d="M10.2 12.8 20 3M15.5 4.8l3.6 3.6M12.4 8l2.5 2.5"/></symbol>
<symbol id="i-copy" viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5.5 15h-.7A1.8 1.8 0 0 1 3 13.2V4.8A1.8 1.8 0 0 1 4.8 3h8.4A1.8 1.8 0 0 1 15 4.8v.7"/></symbol>
<symbol id="i-link" viewBox="0 0 24 24"><path d="M10 13.5a4.5 4.5 0 0 0 6.4.4l2.8-2.8a4.5 4.5 0 0 0-6.4-6.4l-1.4 1.4"/><path d="M14 10.5a4.5 4.5 0 0 0-6.4-.4l-2.8 2.8a4.5 4.5 0 0 0 6.4 6.4l1.4-1.4"/></symbol>
<symbol id="i-edit" viewBox="0 0 24 24"><path d="M4 20l4.5-1 11-11a2.12 2.12 0 0 0-3-3l-11 11z"/><path d="M13.5 6.5l3 3"/></symbol>
<symbol id="i-pause" viewBox="0 0 24 24"><path d="M9 5.5v13M15 5.5v13"/></symbol>
<symbol id="i-play" viewBox="0 0 24 24"><path d="M8 5.5v13l10-6.5z"/></symbol>
<symbol id="i-reset" viewBox="0 0 24 24"><path d="M4 4.5v5.2h5.2"/><path d="M4.6 13.8a8 8 0 1 0 1.7-7.6L4 9.7"/></symbol>
<symbol id="i-trash" viewBox="0 0 24 24"><path d="M4 6.5h16"/><path d="M8.5 6.5V4.8a1.3 1.3 0 0 1 1.3-1.3h4.4a1.3 1.3 0 0 1 1.3 1.3v1.7"/><path d="M6.5 6.5l1 13A1.5 1.5 0 0 0 9 21h6a1.5 1.5 0 0 0 1.5-1.5l1-13"/><path d="M10 10.5v6M14 10.5v6"/></symbol>
<symbol id="i-refresh" viewBox="0 0 24 24"><path d="M20 11.5A8 8 0 1 1 12 4a8 8 0 0 1 5.7 2.4L20 8.5"/><path d="M20 3.5v5h-5"/></symbol>
<symbol id="i-out" viewBox="0 0 24 24"><path d="M14 4h6v6"/><path d="M20 4 11 13"/><path d="M9 6H5.5A1.5 1.5 0 0 0 4 7.5v11A1.5 1.5 0 0 0 5.5 20h11a1.5 1.5 0 0 0 1.5-1.5V15"/></symbol>
<symbol id="i-qr" viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1"/><path d="M14 14h3.2v3.2H14zM20.5 20.5h-3.4M20.5 14v3.4"/></symbol>
<symbol id="i-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.6h.01"/></symbol>
<symbol id="i-send" viewBox="0 0 24 24"><path d="M21 3.5 10.5 14"/><path d="M21 3.5 14.5 21l-4-7-7-4z"/></symbol>
<symbol id="i-eye" viewBox="0 0 24 24"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></symbol>
<symbol id="i-eyeoff" viewBox="0 0 24 24"><path d="M4 4l16 16"/><path d="M10.6 5.9a9.8 9.8 0 0 1 1.4-.4c6 0 9.5 6.5 9.5 6.5a17.6 17.6 0 0 1-2.4 3.2M6.6 6.9A16.6 16.6 0 0 0 2.5 12S6 18.5 12 18.5a9.4 9.4 0 0 0 4.3-1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path d="M4.5 12.5l5 5L19.5 7"/></symbol>
<symbol id="i-chev" viewBox="0 0 24 24"><path d="M6 9.5l6 6 6-6"/></symbol>
<symbol id="i-x" viewBox="0 0 24 24"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></symbol>
<symbol id="i-wifi" viewBox="0 0 24 24"><path d="M3 9.5C8 4.8 16 4.8 21 9.5"/><path d="M6.5 13.5C9.9 10.6 14.1 10.6 17.5 13.5"/><path d="M10 17.2c1.2-1 2.8-1 4 0"/><circle cx="12" cy="19.6" r=".9"/></symbol>
<symbol id="i-unit" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 9.3h16M9.3 9.3V20"/></symbol>
<symbol id="i-sim" viewBox="0 0 24 24"><path d="M6 3h8.5L20 8.5V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><rect x="8.5" y="12" width="7" height="7" rx="1.4"/><path d="M10.7 15.4h.01M13.3 15.4h.01M10.7 17.6h.01M13.3 17.6h.01"/></symbol>
<symbol id="i-fp" viewBox="0 0 24 24"><path d="M12 11.5v4.5"/><path d="M8.6 11a4.7 4.7 0 0 1 7.4-1.4c.6.6.9 1.4.9 2.3v2.3"/><path d="M5.4 9.4A8 8 0 0 1 20 12.6"/><path d="M5.1 12.8c.2 1.7.6 3.4 1.3 5"/><path d="M9 13.3c0-.7 0-1.4.1-2.1"/><path d="M15.3 20.2c.5-1.4.7-2.9.7-4.5"/></symbol>
<symbol id="i-gauge" viewBox="0 0 24 24"><path d="M4.5 19a9 9 0 1 1 15 0"/><path d="M12 14.5 15.5 9"/><circle cx="12" cy="14.5" r="1.6"/><path d="M5.5 15.5h.01M8.2 9h.01M15.8 9h.01"/></symbol>
<symbol id="i-server" viewBox="0 0 24 24"><rect x="3.5" y="4" width="17" height="6.5" rx="1.5"/><rect x="3.5" y="13.5" width="17" height="6.5" rx="1.5"/><path d="M7 7.2h.01M7 16.8h.01M17 10.5h.01"/></symbol>
<symbol id="i-bulb" viewBox="0 0 24 24"><path d="M9.5 18h5"/><path d="M10.2 21h3.6"/><path d="M12 3a6 6 0 0 1 3.6 10.8c-.7.55-1.1 1.2-1.1 2.2h-5c0-1-.4-1.65-1.1-2.2A6 6 0 0 1 12 3z"/></symbol>
<symbol id="i-pal" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 .4 18c1.4 0 2.2-.9 2.2-2 0-.6-.3-1.1-.6-1.5-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.2A4.3 4.3 0 0 0 21 9.9C20.6 6.1 16.7 3 12 3z"/><circle cx="7.6" cy="10.6" r="1"/><circle cx="12" cy="7.4" r="1"/><circle cx="16.4" cy="10.6" r="1"/></symbol>
<symbol id="i-cal" viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M8 3v4M16 3v4M3.5 10.5h17"/></symbol>
<symbol id="i-bot" viewBox="0 0 24 24"><rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 8V4.5M9.5 4.5h5"/><circle cx="9" cy="13" r="1.2"/><circle cx="15" cy="13" r="1.2"/><path d="M9.5 16.2h5"/><path d="M1.8 12.5v3M22.2 12.5v3"/></symbol>
<symbol id="i-plane" viewBox="0 0 24 24"><path d="M21 4 3 11.2l6 2.1L11.2 20l2.6-5.4L21 4z"/><path d="M9 13.3 21 4"/></symbol>
</defs></svg>

<!-- ================= ورود ================= -->
<div id="view-login" class="scene">
  <div class="card3d" id="login-card">
    <div class="shine"></div>
    <div class="halo"><img class="av" src="${G}" alt="GOD"></div>
    <div class="brand">GOD</div>
    <div class="brand-sub">پنل مدیریت ${_k(245)} — ورود مدیر</div>
    <div class="field" style="margin-bottom:10px"><input id="login-user" type="text" placeholder="نام کاربری" autocomplete="username" autocapitalize="off" spellcheck="false"></div>
    <div class="pwrap-lg"><input id="login-pass" type="password" placeholder="رمز عبور پنل" autocomplete="current-password"><button class="eye" id="login-eye" type="button" title="نمایش رمز"><svg class="icn"><use href="#i-eye"/></svg></button></div>
    <button class="btn" id="btn-login" style="margin-top:13px"><svg class="icn"><use href="#i-key"/></svg>ورود به پنل</button>
    <div class="err" id="login-err"></div>
    <div class="lg-chips">
      <span class="chip"><svg class="icn"><use href="#i-cal"/></svg><span data-fadate>—</span></span>
      <span class="chip"><svg class="icn"><use href="#i-clock"/></svg><span id="login-clock" dir="ltr">--:--:--</span></span>
      <span class="chip on"><span class="dot"></span>اتصال امن TLS</span>
    </div>
    <div class="lg-note"><svg class="icn"><use href="#i-shield"/></svg><span>اتصال شما از دامنه رسمی Cloudflare با رمزگذاری انجام می‌شود؛ رمز پنل را فقط در اختیار افراد مورد اعتماد قرار دهید.</span></div>
    <div class="auth-foot"><img class="av" src="${G}" alt=""><a href="${z}" target="_blank">کانال تلگرام</a><a href="https://t.me/pedy_hekmat" target="_blank" rel="noopener" style="margin-inline-start:14px" data-god-contact>ارتباط با من</a></div>
    <div class="ver-chip">GOD PANEL</div>
  </div>
</div>

<!-- ================= اپلیکیشن ================= -->
<div id="view-app" class="app hide">
  <aside>
    <div class="side-brand">
      <img class="av" src="${G}" alt="">
      <div><div class="nm">GOD</div><div class="tg">پنل مدیریت ${_k(245)}</div></div>
    </div>
    <nav class="nav">
      <button data-sec="dash" class="act"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg><span class="txt">داشبورد</span></button>
      <button data-sec="users"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.4"/><path d="M2.8 19.5c.8-3.1 3.2-4.8 6.2-4.8s5.4 1.7 6.2 4.8"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.6c2.6.1 4.5 1.5 5.2 4.1"/></svg><span class="txt">کاربران</span><span class="cnt hide" id="nav-users-count">0</span></button>
      <button data-sec="add" style="display:none!important"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="8" r="3.6"/><path d="M3.2 19.6c.9-3.2 3.4-5 6.8-5s5.9 1.8 6.8 5"/><path d="M18.5 6.5v6M15.5 9.5h6"/></svg><span class="txt">ساخت کاربر</span></button>
      <button data-sec="warp"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/></svg><span class="txt">وارپ</span></button>
      <button data-sec="tools"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3.5 17.3a1.8 1.8 0 0 0 2.5 2.5l5.8-5.8a4 4 0 0 0 5.2-5.4l-2.4 2.4-2.1-.5-.5-2.1z"/></svg><span class="txt">ابزارها</span></button>
      <button data-sec="nodes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4" width="19" height="6.5" rx="2"/><rect x="2.5" y="13.5" width="19" height="6.5" rx="2"/><path d="M6.5 7.25h.01M6.5 16.75h.01"/></svg><span class="txt">نودها</span></button>
      <button data-sec="settings"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.55-1 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h0a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55h0a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v0a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.55 1z"/></svg><span class="txt">تنظیمات</span></button>
    </nav>
    <div class="side-foot">
      <a href="${z}" target="_blank" id="side-telegram"><svg class="icn"><use href="#i-send"/></svg>کانال تلگرام</a>
      <span>GOD PANEL</span>
    </div>
  </aside>

  <main>
    <div class="topbar">
      <h1 id="page-title">داشبورد</h1>
      <div class="sp"></div>
      <span id="upd-status" role="status" aria-live="polite"></span>
      <button class="btn ghost sm" type="button" id="upd-button"><span id="upd-button-text">بررسی آپدیت</span><span id="upd-dot"></span></button>
      <span class="chip" id="kvchip"><span class="dot"></span>…</span>
      <button class="btn ghost sm" id="btn-logout">خروج</button>
    </div>

    <!-- ===== داشبورد ===== -->
    <section class="sec act" id="sec-dash">
      <div class="notice hide" id="no-kv">اتصال KV تشخیص داده نشد — ساخت کاربر و ذخیره‌سازی دائمی غیرفعال است. در تنظیمات ورکر یک فضای KV با نام <span class="kbd">KV</span> متصل کنید.</div>

      <div class="hero3d">
        <div class="card hero-in">
          <div class="hero-logo"><img class="av" src="${G}" alt="GOD"></div>
          <div style="min-width:0">
            <div class="hero-t1">ساخته شده توسط گاد</div>
            <div class="hero-t2">پنل مدیریت ${_k(245)} ${_k(246)} over WebSocket — GOD PANEL</div>
            <div class="hero-chips">
              <span class="chip on"><span class="dot"></span>پنل آنلاین است</span>
              <span class="chip"><svg class="icn"><use href="#i-cal"/></svg><span data-fadate>—</span></span>
              <span class="chip"><svg class="icn"><use href="#i-clock"/></svg><span id="dash-clock" dir="ltr">--:--:--</span></span>
              <span class="chip" id="hero-users"><svg class="icn"><use href="#i-users"/></svg>۰ کاربر</span>
              <span class="chip" id="hero-req" title="درخواست‌های امروز کلادفلر — بخش سهمیه‌ها را ببینید"><svg class="icn"><use href="#i-gauge"/></svg>…</span>
              <span class="chip" id="hero-colo" title="دیتاسنتر کلادفلر که به شما پاسخ می‌دهد — خودکار انتخاب می‌شود و بسته به اپراتور متفاوت است"><svg class="icn"><use href="#i-server"/></svg><span dir="ltr">…</span></span>
              <span class="chip" id="hero-host"><svg class="icn"><use href="#i-globe"/></svg><span dir="ltr">…</span></span>
            </div>
          </div>
        </div>
      </div>

      <div class="grid g-stats" style="margin-top:14px">
        <div class="card stat t3d hl">
          <div class="stat-top"><span class="sic"><svg class="icn"><use href="#i-users"/></svg></span><span class="lbl">کاربران ساخته‌شده</span></div>
          <div class="val" id="st-users">۰</div><div class="sub">مجموع کاربران پنل</div>
        </div>
        <div class="card stat t3d hl">
          <div class="stat-top"><span class="sic"><svg class="icn"><use href="#i-act"/></svg></span><span class="lbl">کاربران فعال</span></div>
          <div class="val" id="st-active">۰</div><div class="sub" id="st-off-sub">غیرفعال: ۰ — منقضی: ۰</div>
        </div>
        <div class="card stat t3d">
          <div class="stat-top"><span class="sic"><svg class="icn"><use href="#i-up"/></svg></span><span class="lbl">آپلود کل</span></div>
          <div class="val" id="st-up">0 B</div><div class="sub">از سمت کاربران به اینترنت</div>
        </div>
        <div class="card stat t3d">
          <div class="stat-top"><span class="sic"><svg class="icn"><use href="#i-down"/></svg></span><span class="lbl">دانلود کل</span></div>
          <div class="val" id="st-down">0 B</div><div class="sub">از اینترنت به کاربران</div>
        </div>
        <div class="card stat t3d">
          <div class="stat-top"><span class="sic"><svg class="icn"><use href="#i-chart"/></svg></span><span class="lbl">ترافیک کل</span></div>
          <div class="val" id="st-total">0 B</div><div class="sub" id="st-usage-sub">آپلود + دانلود</div>
        </div>
        <div class="card stat t3d">
          <div class="stat-top"><span class="sic"><svg class="icn"><use href="#i-db"/></svg></span><span class="lbl">سهمیه کل تعیین‌شده</span></div>
          <div class="val" id="st-quota">∞</div><div class="sub" id="st-quota-sub">مجموع حجم کاربران</div>
        </div>
      </div>

      <div class="grid g2" style="margin-top:14px">
        <div class="panel-card t3d">
          <h2><span class="hic"><svg class="icn"><use href="#i-chart"/></svg></span>بیشترین مصرف <span class="ln"></span></h2>
          <div id="dash-top"></div>
        </div>
        <div class="panel-card t3d hoverglow">
          <h2><span class="hic"><svg class="icn"><use href="#i-info"/></svg></span>وضعیت سیستم <span class="ln"></span></h2>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-zap"/></svg>موتور</span><span class="v">${_k(246)} over WS</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-info"/></svg>نسخه پنل</span><span class="v" id="si-ver">…</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-globe"/></svg>دامنه اتصال</span><span class="v" id="si-host" title="کلیک = کپی دامنه" style="cursor:pointer">—</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-db"/></svg>وضعیت KV</span><span class="v" id="si-kv">…</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-shield"/></svg>${_k(247)} پشتیبان</span><span class="v" id="si-proxy">—</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-globe"/></svg>آی‌پی‌های دلخواه</span><span class="v" id="si-addrs">—</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-gauge"/></svg>تأخیر پاسخ پنل</span><span class="v" id="si-ping">…</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-clock"/></svg>زمان سرور</span><span class="v" id="si-time">--:--:--</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-gauge"/></svg>بازنشانی سهمیه تا</span><span class="v" id="si-reset">--:--:--</span></div>
          <div class="sysrow" id="si-d1wrap" style="display:none"><span class="k"><svg class="icn"><use href="#i-db"/></svg>وضعیت D1</span><span class="v" id="si-d1st">…</span></div>
        </div>
      </div>

      <div class="panel-card t3d hoverglow" style="margin-top:14px">
        <h2><span class="hic"><svg class="icn"><use href="#i-gauge"/></svg></span>سهمیه‌های کلادفلر — پلن رایگان <span class="ln"></span><span class="livchip" id="q-srcchip">زنده</span></h2>
        <div class="qgrid">
          <div class="qitem">
            <div class="qh"><svg class="icn"><use href="#i-globe"/></svg><span class="qn">درخواست‌های امروز</span></div>
            <div class="qv" id="qv-req">— / —</div>
            <div class="qbar"><i id="qb-req"></i></div>
            <div class="qfoot"><span class="qst ok" id="qs-req">آزاد</span><span class="qpct ok" id="qp-req">۰٪</span></div>
            <div class="qsub">سقف پلن رایگان: ۱۰۰٬۰۰۰ درخواست در روز — پنل، ساب و اتصال‌های همه‌ی کاربران شمرده می‌شوند.</div>
          </div>
          <div class="qitem">
            <div class="qh"><svg class="icn"><use href="#i-db"/></svg><span class="qn">حجم مصرفی KV</span></div>
            <div class="qv" id="qv-kv">— / —</div>
            <div class="qbar"><i id="qb-kv"></i></div>
            <div class="qfoot"><span class="qst ok" id="qs-kv">آزاد</span><span class="qpct ok" id="qp-kv">۰٪</span></div>
            <div class="qsub" id="qs2-kv">حجم واقعی مقادیر ذخیره‌شده در KV پنل — سقف مجاز پلن: ۱ گیگابایت.</div>
          </div>
          <div class="qitem">
            <div class="qh"><svg class="icn"><use href="#i-edit"/></svg><span class="qn">نوشتن KV امروز</span></div>
            <div class="qv" id="qv-wr">— / —</div>
            <div class="qbar"><i id="qb-wr"></i></div>
            <div class="qfoot"><span class="qst ok" id="qs-wr">آزاد</span><span class="qpct ok" id="qp-wr">۰٪</span></div>
            <div class="qsub">سقف: ۱٬۰۰۰ نوشتن در روز — ساخت کاربر، ذخیره تنظیمات و ثبت مصرف.</div>
          </div>
          <div class="qitem">
            <div class="qh"><svg class="icn"><use href="#i-eye"/></svg><span class="qn">خواندن KV امروز</span></div>
            <div class="qv" id="qv-rd">— / —</div>
            <div class="qbar"><i id="qb-rd"></i></div>
            <div class="qfoot"><span class="qst ok" id="qs-rd">آزاد</span><span class="qpct ok" id="qp-rd">۰٪</span></div>
            <div class="qsub">سقف: ۱۰۰٬۰۰۰ خواندن در روز — نمایش لیست کاربران و صفحه‌ی اشتراک.</div>
          </div>
          <div class="qitem">
            <div class="qh"><svg class="icn"><use href="#i-db"/></svg><span class="qn">نوشتن D1 امروز</span></div>
            <div class="qv" id="qv-d1w">— / —</div>
            <div class="qbar"><i id="qb-d1w"></i></div>
            <div class="qfoot"><span class="qst ok" id="qs-d1w">آزاد</span><span class="qpct ok" id="qp-d1w">۰٪</span></div>
            <div class="qsub">سقف: ۱۰۰٬۰۰۰ ردیف در روز — ریست ۰۰:۰۰ UTC (۰۳:۳۰ تهران).</div>
          </div>
          <div class="qitem">
            <div class="qh"><svg class="icn"><use href="#i-eye"/></svg><span class="qn">خواندن D1 امروز</span></div>
            <div class="qv" id="qv-d1r">— / —</div>
            <div class="qbar"><i id="qb-d1r"></i></div>
            <div class="qfoot"><span class="qst ok" id="qs-d1r">آزاد</span><span class="qpct ok" id="qp-d1r">۰٪</span></div>
            <div class="qsub">سقف: ۵٬۰۰۰٬۰۰۰ ردیف در روز — حجم تجمعی: <b id="qv-d1t">—</b></div>
          </div>
        </div>
        <div class="qbanner" id="q-banner" style="display:none"></div>
        <div style="margin-top:14px">
          <div style="font-size:12px;color:var(--mut);display:flex;align-items:center;gap:7px;font-weight:700"><svg class="icn"><use href="#i-chart"/></svg>روند درخواست‌های ۷ روز اخیر</div>
          <div class="qhist" id="q-hist"></div>
        </div>
        <div class="qmeta">
          <span><svg class="icn"><use href="#i-clock"/></svg> بازنشانی سهمیه تا <b id="q-reset-in">--:--:--</b></span>
          <span id="q-scan">…</span>
          <span class="mut" id="q-srcnote">شمارش شامل ترافیک خود پنل هم می‌شود — اعداد تقریبی و زنده‌اند</span>
        </div>
      </div>

      <div class="grid g2" style="margin-top:14px">
        <div class="panel-card t3d hoverglow">
          <h2><span class="hic"><svg class="icn"><use href="#i-user"/></svg></span>کاربران تازه <span class="ln"></span></h2>
          <div id="dash-recent"></div>
        </div>
        <div class="panel-card t3d hoverglow">
          <h2><span class="hic"><svg class="icn"><use href="#i-key"/></svg></span>راهنمای سریع اتصال <span class="ln"></span></h2>
          <div class="step"><span class="sn">۱</span><span class="st-x">در بخش <b>ساخت کاربر</b> یک کاربر با حجم و مدت اعتبار بسازید.</span></div>
          <div class="step"><span class="sn">۲</span><span class="st-x">روی آیکون <b>QR</b> بزنید و لینک اشتراک اختصاصی را کپی کنید.</span></div>
          <div class="step"><span class="sn">۳</span><span class="st-x">در نرم‌افزار (${_k(248)}، ${_k(249)}، ${_k(250)}…) اشتراک را <b>ایمپورت</b> کنید.</span></div>
          <div class="step"><span class="sn">۴</span><span class="st-x">یک بار <b>به‌روزرسانی اشتراک</b> بزنید و وصل شوید.</span></div>
          <div class="gstrow">
            <div class="gst"><div class="g1">پروتکل</div><div class="g2v">${_k(246)}</div></div>
            <div class="gst"><div class="g1">شبکه</div><div class="g2v">WebSocket</div></div>
            <div class="gst"><div class="g1">امنیت</div><div class="g2v hl">TLS</div></div>
          </div>
        </div>
      </div>

    </section>

    <!-- ===== کاربران ===== -->
    <section class="sec" id="sec-users">
      <div class="sechd">
        <input class="inp-sm" id="user-search" placeholder="جستجوی کاربر…">
        <div class="sp"></div>
        <button class="btn sm" id="u-add"><svg class="icn"><use href="#i-plus"/></svg>کاربر جدید</button>
        <button class="btn ghost sm" id="u-refresh"><svg class="icn"><use href="#i-refresh"/></svg>به‌روزرسانی</button>
      </div>
      <div class="tblwrap">
        <table>
          <thead><tr><th>کاربر</th><th>وضعیت</th><th>متصل</th><th>حجم مصرفی / سهمیه</th><th>انقضا</th><th>سرعت</th><th>پورت‌ها</th><th>عملیات</th></tr></thead>
          <tbody id="users-body"></tbody>
        </table>
      </div>
    </section>

    <!-- ===== ساخت کاربر (فرم گروه‌بندی‌شده + پیش‌نمایش زنده) ===== -->
    <section class="sec" id="sec-add">
      <div style="max-width:880px;margin:0 0 10px"><button class="btn ghost sm" id="nu-back">→ برگشت به کاربران</button></div>
      <div class="panel-card" style="max-width:880px">
        <h2><span class="hic"><svg class="icn"><use href="#i-plus"/></svg></span>ساخت کاربر جدید <span class="ln"></span></h2>

        <div class="fgrp">
          <div class="fgtitle"><span class="fnum">۱</span><svg class="icn"><use href="#i-user"/></svg>مشخصات کاربر</div>
          <div class="frow f2">
            <div><label>نام کاربری (لاتین، ۲ تا ۲۴ کاراکتر)</label><input id="nu-name" placeholder="مثلاً: ali1" dir="ltr"></div>
            <div><label>یادداشت (اختیاری)</label><input id="nu-note" placeholder="مثلاً: مخصوص گوشی علی"></div>
          </div>
        </div>

        <div class="fgrp" id="nu-node-grp" style="display:none"><div class="fgtitle">ورکر (نود)</div><div class="frow"><div><label>این کاربر به کدام ورکر وصل شود؟</label><select id="nu-node"></select></div></div></div><div class="fgrp">
          <div class="fgtitle"><span class="fnum">۲</span><svg class="icn"><use href="#i-sim"/></svg>اپراتور و اثر انگشت TLS</div>
          <div class="frow f2">
            <div>
              <label>سیم‌کارت / اپراتور (اختیاری)</label>
              <div class="pkfield" id="nu-op"></div>
            </div>
            <div>
              <label>اثر انگشت TLS (فینگرپرینت)</label>
              <div class="pkfield" id="nu-fp"></div>
            </div>
          <div id="nu-ipnw" style="display:none;margin-top:12px">
            <label id="nu-ipnl">تعداد آی‌پی تمیز</label>
            <div class="ipc-chips" id="nu-ipn" style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;max-width:420px"></div>
            <div class="lg" id="nu-ipnh" style="margin-top:5px"></div>
          </div>

          </div>
          <div class="frow" style="margin-top:12px"><label class="chk"><input type="checkbox" id="nu-frag"> ${_k(251)} TLS — در لینک کاربر ثبت می‌شود و کلاینت خودکار اعمال می‌کند</label></div><div class="lg">اپراتور به‌عنوان <b>برچسب</b> روی کاربر ثبت می‌شود (در جدول و صفحه اشتراک دیده می‌شود؛ اسم کانفیگ‌ها پیش‌فرض می‌ماند و فقط کانفیگ‌های اضافهٔ آی‌پی تمیز اسم اپراتور را دارند). اثر انگشت TLS هم مثل پنل‌های حرفه‌ای انتخاب می‌شود — کروم، فایرفاکس، سافاری، iOS، اندروید، اج یا تصادفی — و در لینک‌ها با پارامتر <b>fp</b> اعمال می‌شود. اتصال همیشه از دامنه خودِ کلادفلر انجام می‌گیرد.</div>
        </div>

        <div class="fgrp">
          <div class="fgtitle"><span class="fnum">۳</span><svg class="icn"><use href="#i-db"/></svg>حجم و مدت اعتبار</div>
          <div class="frow f2">
            <div>
              <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="nu-unlimited"> حجم نامحدود</label>
              <div style="display:flex;gap:8px"><input id="nu-quota" type="number" min="0" step="any" placeholder="حجم" dir="ltr"><div class="pkfield" id="nu-unit" style="max-width:148px;flex-shrink:0"></div></div>
            </div>
            <div>
              <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="nu-noexpiry"> بدون انقضا</label>
              <div style="display:flex;gap:8px">
                <input id="nu-days" type="number" min="0" placeholder="روز" dir="ltr">
                <input id="nu-hours" type="number" min="0" placeholder="ساعت" dir="ltr">
                <input id="nu-mins" type="number" min="0" placeholder="دقیقه" dir="ltr">
              </div>
            </div>
            <div>
              <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="nu-hold"> شروع انقضا از اولین اتصال</label>
              <div style="display:flex;gap:8px">
                <input id="nu-hold-days" type="number" min="0" placeholder="روز" dir="ltr" disabled>
                <input id="nu-hold-hours" type="number" min="0" placeholder="ساعت" dir="ltr" disabled>
                <input id="nu-hold-mins" type="number" min="0" placeholder="دقیقه" dir="ltr" disabled>
              </div>
            </div>
          </div>
        </div>

        <div class="fgrp">
          <div class="fgtitle"><span class="fnum">۴</span><svg class="icn"><use href="#i-zap"/></svg>سرعت، پورت‌ها و تعداد افراد</div>
          <div class="frow f3">
            <div>
              <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="nu-nospeed" checked> سرعت نامحدود</label>
              <input id="nu-speed" type="number" min="0" step="any" placeholder="محدودیت سرعت (مگابیت بر ثانیه)" disabled dir="ltr">
            </div>
            <div>
              <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="nu-allports" checked> همه پورت‌ها</label>
              <div class="pgrid" id="nu-ports"></div>
            </div>
            <div>
              <label>حداکثر اتصال همزمان (تعداد افراد)</label>
              <input id="nu-maxconn" type="number" min="1" max="50" value="10" dir="ltr" title="چند نفر می‌توانند همزمان با این ${_k(245)} وصل باشند">
            </div>
          </div>
          <div class="lg">راهنما: حجم = سقف مصرف کل (آپلود + دانلود). انقضا = مهلت استفاده. سرعت به‌ازای هر کاربر اعمال می‌شود. «تعداد افراد» یعنی حداکثر چند نفر (بر اساس IP یکتا) همزمان با این ${_k(245)} مجازند — هر نفر ممکن است چندین اتصال همزمان باز کند و شمارش دقیقاً بر پایه‌ی نفر است، نه تعداد اتصال. تعداد متصلینِ لحظه‌ای در جدول کاربران و صفحه اشتراک نمایش داده می‌شود. اگر پورت‌های خاصی انتخاب شوند، اتصال فقط از همان پورت‌ها پذیرفته می‌شود.</div>
        </div>

        <div class="nu-preview">
          <div class="nvp-title"><svg class="icn"><use href="#i-info"/></svg>پیش‌نمایش زنده کاربر</div>
          <div class="nvp-grid" id="nu-preview-grid"></div>
        </div>

        <div class="err" id="nu-err"></div>
        <div class="mfoot">
          <button class="btn" id="btn-nu-create" style="min-width:170px"><svg class="icn"><use href="#i-plus"/></svg><span>ساخت کاربر</span></button>
          <button class="btn ghost" id="btn-nu-reset"><svg class="icn"><use href="#i-reset"/></svg>خالی کردن فرم</button>
        </div>
      </div>
    </section>

    <!-- ===== تنظیمات پنل ===== -->
    <section class="sec" id="sec-tools">
  <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr))">
<div class="panel-card t3d">
          <h2><span class="hic"><svg class="icn"><use href="#i-bot"/></svg></span>ربات تلگرام پنل <span class="ln"></span><span class="stt-b off" id="tgbot-badge">قطع</span></h2>
          <div class="note" style="margin-bottom:12px">با توکنی که از <span class="kbd">@BotFather</span> گرفتید، ربات را به پنل وصل کنید — وضعیت پنل، تعداد متصلین و لینک اشتراک کاربران از داخل تلگرام در دسترس شماست.</div>
          <div class="pwrap-lg" style="position:relative">
            <input id="tgbot-token" type="password" placeholder="123456789:AAHxxx… (کپی کامل از @BotFather)" dir="ltr" style="padding-left:46px">
            <button class="eye" id="tgbot-eye" type="button" title="نمایش توکن"><svg class="icn"><use href="#i-eye"/></svg></button>
          </div>
          <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
            <button class="btn sm" id="btn-tgbot-connect"><svg class="icn"><use href="#i-zap"/></svg>اتصال ربات</button>
            <button class="btn ghost sm" id="btn-tgbot-disconnect"><svg class="icn"><use href="#i-reset"/></svg>قطع اتصال</button>
            <button class="btn ghost sm" id="btn-tgbot-resetadmin">تغییر ادمین</button>
          </div>
          <div class="bot-status" id="tgbot-status" style="margin-top:13px">
            <div><span class="k">وضعیت</span><span class="v" id="tgb-state">متصل نیست</span></div>
            <div><span class="k">ربات</span><span class="v" id="tgb-user" dir="ltr">—</span></div>
            <div><span class="k">ادمین</span><span class="v" id="tgb-admin" dir="ltr">—</span></div>
            <div><span class="k">Webhook</span><span class="v" id="tgb-hook" dir="ltr">—</span></div>
          </div>
          <div class="err" id="tgbot-err"></div>
          <div class="note" style="margin-top:11px">بعد از اتصال، در تلگرام به ربات <b>/start</b> بزنید — اولین نفری که پیام بدهد ادمین ربات می‌شود (از دکمه «تغییر ادمین» قابل ریست است). دستورها: /status وضعیت پنل — /config &lt;نام&gt; لینک اشتراک کاربر — /announce اعلان — /maint تعمیر — /backup بکاپ کامل.</div>
        </div>
        
    ${_k(253)}
    <div class="panel-card">
      <h2>ظاهر پنل <span class="ln"></span></h2>
      <div class="note">یکی از پوسته‌ها را انتخاب کن (روی همین مرورگر ذخیره می‌شود). چهار پوستهٔ آخر طراحی و چیدمان کاملاً متفاوتی دارند.</div>
      <div class="row" style="flex-wrap:wrap"><button class="btn ghost" id="sk-purple">بنفش · مشکی · طلایی</button><button class="btn ghost" id="sk-gold">مشکی · طلایی</button><button class="btn ghost" id="sk-lux">مروارید · طلا (لوکس)</button><button class="btn ghost" id="sk-aurora">آئورا · شیشهٔ رنگین</button><button class="btn ghost" id="sk-persia">فیروزه · کاشی ایرانی</button><button class="btn ghost" id="sk-pop">پاپ · نئوبروتال</button></div>
    </div>
    <div class="panel-card">
      <h2>قطع و وصل اضطراری <span class="ln"></span></h2>
      <div class="note">«قطع اضطراری» همه‌ی کاربران فعال را غیرفعال می‌کند و «وصل همه» وضعیت قبلی را برمی‌گرداند.</div>
      <div class="row"><button class="btn danger" id="tl-kill">قطع اضطراری</button><button class="btn" id="tl-revive">وصل همه</button></div>
      <div class="tl-out" id="tl-kill-out"></div>
    </div>
    <div class="panel-card">
      <h2>اعلان و حالت تعمیر <span class="ln"></span></h2>
      <div class="note">متن، بالای پنل و صفحه‌ی اشتراک کاربران نمایش داده می‌شود.</div>
      <textarea id="tl-text" rows="3" placeholder="متن اعلان یا پیام تعمیر…"></textarea>
      <div class="row"><button class="btn" id="tl-an-set">ثبت اعلان</button><button class="btn" id="tl-mt-set">ثبت حالت تعمیر</button><button class="btn" id="tl-an-clear">پاک کردن</button></div>
      <div class="tl-out" id="tl-an-state"></div>
    </div>
    <div class="panel-card">
      <h2>بکاپ و بازیابی کامل <span class="ln"></span></h2>
      <div class="note">بکاپ ۱۰۰٪: همه‌ی کاربران، مصرف زنده (شامل کاربران نود)، تنظیمات، ادمین، نودها، ${_k(251)} و وضعیت پنل در یک فایل JSON — و اگر ربات تلگرام تنظیم باشد، یک نسخه هم به تلگرام می‌رود. «بازیابی» همه‌چیز را دقیقاً به لحظه‌ی بکاپ برمی‌گرداند.</div>
      <div class="row"><button class="btn" id="tl-backup">دانلود بکاپ کامل</button></div>
      <div class="row"><input type="file" id="tl-restore-file" accept=".json,application/json" style="flex:1;min-width:160px;font-size:12px"><button class="btn danger" id="tl-restore">بازیابی بکاپ</button></div>
      <div class="tl-out" id="tl-backup-out"></div>
    </div>
    <div class="panel-card">
      <h2>تست لینک اشتراک <span class="ln"></span></h2>
      <div class="note">لینک اشتراک یا توکن کاربر را بگذارید تا وضعیتش بررسی شود.</div>
      <input type="text" id="tl-sub" placeholder="https://…/sub?token=…" dir="ltr">
      <div class="row"><button class="btn" id="tl-diag">بررسی</button></div>
      <div class="tl-out" id="tl-diag-out"></div>
    </div>
  </div>
</section>

    <!-- ===== نودها ===== -->
    <section class="sec" id="sec-nodes">
      <div class="panel-card">
        <h2><span class="hic"><svg class="icn"><use href="#i-db"/></svg></span>مدیریت نودها <span class="ln"></span></h2>
        <div class="note">هر نود یک ورکر روی حساب کلودفلر دیگر است. کاربرِ اختصاص‌یافته به نود مستقیم به آن وصل می‌شود و ترافیکش از سهمیه‌ی پنل اصلی کم نمی‌شود (فقط خواندن لینک اشتراک از پنل اصلی انجام می‌شود).</div>
        <div id="nd-list"></div>
        <div class="row"><input type="text" id="nd-name" placeholder="نام نود (مثلاً نود ۱)" style="flex:1;min-width:140px"><input type="text" id="nd-host" dir="ltr" placeholder="node1.example.workers.dev" style="flex:2;min-width:200px"></div>
        <div class="row"><input type="text" id="nd-secret" dir="ltr" placeholder="رمز نود (NODE_SECRET، حداقل ۱۶ کاراکتر)" style="flex:1"></div>
        <div class="row"><button class="btn" id="nd-add">افزودن نود</button><button class="btn" id="nd-sync">همگام‌سازی و دریافت مصرف</button></div>
        <div class="tl-out" id="nd-out"></div>
        <div class="note" style="margin-top:14px"><b>تخصیص کاربران</b> — هر کاربر به کدام ورکر وصل باشد:</div>
        <div id="nd-users"></div>
        <div class="note" style="margin-top:12px"><b>انتقال گروهی</b> — همه‌ی کاربران یک‌جا به نود انتخابی یا پنل اصلی منتقل شوند:</div>
        <div class="row"><select id="nd-move-node" style="flex:1;min-width:140px"></select><button class="btn" id="nd-move-all">انتقال همه</button></div>
      </div>
      <div class="panel-card" style="margin-top:14px">
        <h2><span class="hic"><svg class="icn"><use href="#i-gauge"/></svg></span>آمار و وضعیت نودها <span class="ln"></span></h2>
        <div class="note">برای هر نود یک جدول جدا: سهمیه‌های روزانه به همان سبک سهمیه‌های کلادفلر + وضعیت اتصال. با «همگام‌سازی و دریافت مصرف» به‌روز می‌شود.</div>
        <div id="nd-stats"></div>
      </div>
    </section>

    <!-- ===== وارپ (صفحهٔ جدا: تنظیمات، دسته‌ها، کاربران، اسکن، فایل و QR) ===== -->
    <section class="sec" id="sec-warp">
      <style>
#sec-warp .wp-wrap{max-width:900px;margin:0 auto;display:flex;flex-direction:column;gap:12px}
#sec-warp .wp-stat{display:flex;gap:7px;flex-wrap:wrap;min-width:0}
#sec-warp .wp-pill{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:700;padding:5px 12px;border-radius:99px;border:1px solid var(--line);background:color-mix(in srgb,var(--txt) 5%,transparent);color:var(--txt);white-space:nowrap}
#sec-warp #wp-stat .wp-pill{max-width:100%;overflow:hidden;text-overflow:ellipsis}
#sec-warp .wp-wrap{min-width:0}
#sec-warp .wp-sn{overflow-wrap:anywhere}
#sec-warp .wp-pill.ok{color:var(--ok);border-color:color-mix(in srgb,var(--ok) 45%,transparent);background:color-mix(in srgb,var(--ok) 12%,transparent)}
#sec-warp .wp-pill.gold{color:var(--accHi);border-color:var(--line2);background:color-mix(in srgb,var(--blue) 14%,transparent)}
#sec-warp .wp-pill.bad{color:var(--bad);border-color:color-mix(in srgb,var(--bad) 45%,transparent);background:color-mix(in srgb,var(--bad) 10%,transparent)}
#sec-warp .wp-pill.off{color:var(--mut)}
#sec-warp .wp-tabs{display:flex;gap:5px;padding:5px;border:1px solid var(--line);border-radius:16px;background:color-mix(in srgb,var(--txt) 4%,transparent);overflow-x:auto;scrollbar-width:none}
#sec-warp .wp-tabs::-webkit-scrollbar{display:none}
#sec-warp .wp-tabs .btn{flex:1 0 auto;padding:9px 12px;font-size:12.5px;border-radius:12px;white-space:nowrap;gap:6px}
#sec-warp .wp-tabs .btn.ghost{background:transparent!important;border-color:transparent!important;color:var(--mut)}
#sec-warp .wp-tabs .btn .icn{width:15px;height:15px}
#sec-warp .wp-msg{font-size:12.5px;padding:8px 12px;border-radius:12px;border:1px solid var(--line);background:color-mix(in srgb,var(--blue) 8%,transparent)}
#sec-warp .wp-msg:empty{display:none}
#sec-warp .wp-pane{display:none}
#sec-warp .wp-pane.act{display:block;animation:wpIn .25s ease}
@keyframes wpIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
#sec-warp .wp-ph{display:flex;align-items:center;gap:8px;margin-bottom:10px}
#sec-warp .wp-ph b{font-size:14.5px}
#sec-warp .wp-sp{flex:1}
#sec-warp .wp-q{width:24px;height:24px;border-radius:50%;border:1px solid var(--line2);background:transparent;color:var(--accHi);font-weight:700;font-size:12.5px;font-family:inherit;cursor:pointer;display:inline-grid;place-items:center;padding:0;flex-shrink:0}
#sec-warp .wp-help{font-size:12px;line-height:1.9;color:var(--mut);border:1px dashed var(--line);border-radius:12px;padding:9px 12px;margin:0 0 10px}
#sec-warp .wp-help[hidden]{display:none}
#sec-warp .wp-row2{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-top:10px}
#sec-warp .wp-opt{display:flex;align-items:center;gap:10px;padding:11px 12px;border:1px solid var(--line);border-radius:14px;margin-top:9px;cursor:pointer}
#sec-warp .wp-opt input[type=checkbox]{width:17px;height:17px;flex-shrink:0;margin:0}
#sec-warp .wp-opt b{display:block;font-size:13px}
#sec-warp .wp-opt small{display:block;color:var(--mut);font-size:11.5px;margin-top:2px}
#sec-warp select,#sec-warp textarea{color:var(--txt);border:1px solid var(--line);border-radius:10px;padding:7px 10px;background:transparent;font-size:12.5px;font-family:inherit}
#sec-warp select option{color:#111}
#sec-warp textarea{width:100%;font-family:monospace;font-size:12px;padding:9px}
#sec-warp .wp-sel{display:flex;align-items:center;gap:7px;font-size:12.5px;flex-wrap:wrap}
#sec-warp .wp-uslot{margin-bottom:10px}
#sec-warp .wp-sub{font-size:12px;font-weight:700;color:var(--mut);margin:12px 0 6px}
#sec-warp .wp-note{font-size:11.5px;margin-top:6px;line-height:1.8}
#sec-warp .wp-empty{font-size:12.5px;color:var(--mut);text-align:center;padding:18px 10px;border:1px dashed var(--line);border-radius:14px}
#sec-warp .wp-ulist{display:flex;flex-direction:column;gap:9px}
#sec-warp .wp-ucard{border:1px solid var(--line);border-radius:15px;padding:11px 13px;background:color-mix(in srgb,var(--txt) 3%,transparent);position:relative}
#sec-warp .wp-uh{display:flex;align-items:center;gap:8px}
#sec-warp .wp-un{font-weight:800;font-size:13.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0}
#sec-warp .wp-ub{font-size:11px;font-weight:700;padding:3px 9px;border-radius:99px;white-space:nowrap}
#sec-warp .wp-ub.ok{color:var(--ok);background:color-mix(in srgb,var(--ok) 14%,transparent)}
#sec-warp .wp-ub.no{color:var(--mut);background:color-mix(in srgb,var(--txt) 7%,transparent)}
#sec-warp .wp-dots{width:32px;height:30px;border-radius:10px;border:1px solid transparent;background:transparent;color:var(--mut);cursor:pointer;font-size:18px;line-height:1;padding:0}
#sec-warp .wp-dots:hover{border-color:var(--line)}
#sec-warp .wp-menu{position:absolute;left:10px;top:42px;z-index:30;min-width:190px;border:1px solid var(--line2);border-radius:13px;padding:5px;background:linear-gradient(var(--card2,#1a1426),var(--card2,#1a1426)),var(--bg1,#1a1426);box-shadow:0 14px 34px -10px rgba(0,0,0,.45);display:flex;flex-direction:column}
#sec-warp .wp-menu button{background:transparent;border:0;color:var(--txt);text-align:right;padding:9px 11px;border-radius:9px;font-weight:600;font-size:12.5px;font-family:inherit;cursor:pointer}
#sec-warp .wp-menu button:hover{background:color-mix(in srgb,var(--blue) 12%,transparent)}
#sec-warp .wp-menu button.dg{color:var(--bad)}
#sec-warp .wp-cats{display:flex;gap:6px;flex-wrap:wrap;margin-top:9px}
#sec-warp .wp-cat{font-weight:700;font-size:12px;font-family:inherit;padding:6px 13px;border-radius:99px;border:1px solid var(--line2);background:transparent;color:var(--mut);cursor:pointer;transition:background .15s,color .15s}
#sec-warp .wp-cat.on{background:var(--accGrad);color:#fff;border-color:transparent;box-shadow:0 4px 12px -6px var(--blue)}
#sec-warp .wp-cat.em{opacity:.6}
#sec-warp .wp-scard{border:1px solid var(--line2);border-radius:16px;padding:13px;background:color-mix(in srgb,var(--blue) 5%,transparent)}
#sec-warp .wp-shd{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
#sec-warp .wp-sn{font-size:14px}
#sec-warp .wp-av{width:28px;height:28px;border-radius:50%;display:inline-grid;place-items:center;color:#fff;font-weight:800;font-size:13px;flex-shrink:0}
#sec-warp .wp-meta{font-size:11.5px;margin-top:5px}
#sec-warp .wp-hint{margin-top:10px;font-size:12.5px;font-weight:700;color:var(--warn);padding:9px 12px;border-radius:12px;border:1px solid color-mix(in srgb,var(--warn) 40%,transparent);background:color-mix(in srgb,var(--warn) 10%,transparent)}
#sec-warp .wp-hint.bad{color:var(--bad);border-color:color-mix(in srgb,var(--bad) 40%,transparent);background:color-mix(in srgb,var(--bad) 8%,transparent)}
#sec-warp .wp-top{display:flex;flex-direction:column;gap:7px;margin-top:11px}
#sec-warp .wp-ep{display:flex;align-items:center;gap:10px;padding:10px 12px;border:1px solid var(--line);border-radius:13px;background:color-mix(in srgb,var(--txt) 3%,transparent)}
#sec-warp .wp-epa{font-family:monospace;font-size:12.5px;font-weight:700;flex:1;min-width:0;text-align:left;white-space:nowrap;letter-spacing:-.2px}
#sec-warp .wp-ping{font-weight:800;font-size:13px;min-width:46px;text-align:center}
#sec-warp .wp-ping small{font-size:10px;font-weight:600;margin-right:1px}
#sec-warp .wp-ping.ok{color:var(--ok)}
#sec-warp .wp-ping.mid{color:var(--warn)}
#sec-warp .wp-ping.bad{color:var(--bad)}
#sec-warp .wp-tag{font:700 10.5px monospace;padding:3px 7px;border-radius:7px;border:1px solid var(--line);color:var(--mut)}
#sec-warp .wp-tag.awg{color:var(--accHi);border-color:var(--line2);background:color-mix(in srgb,var(--blue) 12%,transparent)}
#sec-warp .wp-loss{display:flex;flex-direction:column;align-items:center;font-size:12px;min-width:34px;color:var(--ok)}
#sec-warp .wp-loss.bad{color:var(--warn)}
#sec-warp .wp-loss small{font-size:9.5px;color:var(--mut)}
#sec-warp .wp-cp{border:0;background:transparent;color:var(--mut);cursor:pointer;font-size:16px;padding:2px 4px}
#sec-warp .wp-cp:hover{color:var(--accHi)}
#sec-warp .wp-save{display:flex;gap:8px;align-items:center;margin-top:11px;flex-wrap:wrap}
#sec-warp .wp-save .wp-sel{flex:1;min-width:150px;border:1px solid var(--line);border-radius:12px;padding:4px 10px}
#sec-warp .wp-save .wp-sel select{border:0;flex:1;font-weight:700}
#sec-warp .wp-save .btn{min-width:80px}
#sec-warp details.wp-acc{border:1px solid var(--line);border-radius:13px;margin-top:9px;overflow:hidden}
#sec-warp details.wp-acc>summary{cursor:pointer;list-style:none;padding:11px 13px;font-size:12.5px;font-weight:700;display:flex;align-items:center;gap:8px}
#sec-warp details.wp-acc>summary::-webkit-details-marker{display:none}
#sec-warp details.wp-acc>summary:after{content:'⌄';margin-right:auto;color:var(--mut);font-size:15px;transition:transform .2s}
#sec-warp details.wp-acc[open]>summary:after{transform:rotate(180deg)}
#sec-warp details.wp-acc>*:not(summary){margin:0 13px 12px}
#sec-warp .wp-all{max-height:340px;overflow-y:auto}
#sec-warp .wp-row{display:flex;align-items:center;gap:8px;padding:7px 2px;border-bottom:1px solid var(--line);font-size:12px;cursor:pointer}
#sec-warp .wp-row:last-child{border-bottom:0}
#sec-warp .wp-row input{width:15px;height:15px;margin:0}
#sec-warp .wp-n{min-width:18px}
#sec-warp .wp-all .wp-epa{overflow:hidden;text-overflow:ellipsis}
#sec-warp .wp-chips{display:flex;gap:5px;flex-wrap:wrap}
#sec-warp .wp-chip{font:600 11px monospace;padding:3px 8px;border-radius:8px;border:1px solid var(--line);color:var(--mut2,var(--mut));opacity:.75}
#sec-warp .wp-chip.on{opacity:1;color:var(--ok);border-color:color-mix(in srgb,var(--ok) 45%,transparent);background:color-mix(in srgb,var(--ok) 10%,transparent)}
#sec-warp .wp-chip small{margin-right:3px;font-size:9.5px;color:var(--accHi)}
#sec-warp .wp-hrow{display:flex;align-items:center;gap:9px;width:100%;padding:10px 12px;margin-top:6px;border:1px solid var(--line);border-radius:13px;background:transparent;color:var(--txt);font:inherit;font-size:12.5px;cursor:pointer;text-align:right}
#sec-warp .wp-hrow:hover,#sec-warp .wp-hrow.act{border-color:var(--line2);background:color-mix(in srgb,var(--blue) 7%,transparent)}
#sec-warp .wp-hn{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#sec-warp .wp-chev{color:var(--mut);font-size:16px}
#sec-warp .wp-code{margin-top:7px;font-family:monospace;font-size:11.5px;word-break:break-all;border:1px solid var(--line);border-radius:10px;padding:9px;user-select:all}
#sec-warp .wp-big{width:100%;padding:13px;font-size:14px}
#sec-warp .wp-hide{display:none!important}
@media (max-width:560px){
 #sec-warp .wp-tabs .btn{padding:9px 9px;font-size:12px}
 #sec-warp .wp-tabs .btn .icn{display:none}
 #sec-warp .wp-ep{gap:6px;padding:9px 9px}
 #sec-warp .wp-epa{font-size:11px}
 #sec-warp .wp-ping{min-width:40px;font-size:12px}
 #sec-warp .wp-cp{padding:2px}
 #sec-warp .wp-hc{display:none}
 #sec-warp .wp-row .wp-n{display:none}
 #sec-warp .wp-row{gap:6px}
 #sec-warp .wp-row .wp-epa{font-size:10.5px;letter-spacing:-.3px}
 #sec-warp .wp-row .wp-tag{padding:2px 4px}
 #sec-warp .wp-row .wp-ping{min-width:36px}
}
      </style>
      <div class="wp-wrap">
        <div class="wp-stat" id="wp-stat"></div>
        <div class="wp-tabs" id="wp-tabs">
          <button type="button" class="btn sm" data-wt="set"><svg class="icn"><use href="#i-key"/></svg>تنظیمات</button>
          <button type="button" class="btn ghost sm" data-wt="cats"><svg class="icn"><use href="#i-db"/></svg>دسته‌ها</button>
          <button type="button" class="btn ghost sm" data-wt="users"><svg class="icn"><use href="#i-users"/></svg>کاربران</button>
          <button type="button" class="btn ghost sm" data-wt="scan"><svg class="icn"><use href="#i-gauge"/></svg>اسکن</button>
          <button type="button" class="btn ghost sm" data-wt="file"><svg class="icn"><use href="#i-qr"/></svg>فایل و QR</button>
        </div>
        <div class="wp-msg" id="warp-msg"></div>

        <!-- تب ۱: تنظیمات -->
        <div class="panel-card wp-pane act" data-wp="set">
          <div class="wp-ph"><b>تنظیمات وارپ</b><span class="wp-sp"></span><button type="button" class="wp-q" data-help="wh-set">?</button></div>
          <div class="wp-help" id="wh-set" hidden>برای هر کاربر یک اکانت وارپ جدا (کلید و آی‌پی و ریمارک اختصاصی) ساخته می‌شود و لینک WireGuard آن خودکار در انتهای اشتراک همان کاربر اضافه می‌شود — برخلاف BPB که کلید را بین همه مشترک می‌کند. ابطال واقعی: حذف اکانت از سمت کلادفلر. اگر API غیررسمی کلادفلر قطع شد، «کلید دستی» فال‌بک است. توجه: سهمیهٔ حجم روی ترافیک وارپ اعمال نمی‌شود (ترافیک وارپ از ورکر عبور نمی‌کند)؛ کنترل با فعال/غیرفعال کردن و ابطال اکانت.</div>
          <label class="wp-opt"><input type="checkbox" id="warp-enabled"><span><b>فعال‌سازی وارپ در اشتراک‌ها</b><small>لینک و دکمه‌های دانلود وارپ در صفحهٔ اشتراک کاربرانِ دارای اکانت نمایش داده می‌شود</small></span></label>
          <label class="wp-opt"><input type="checkbox" id="warp-pro"><span><b>حالت Pro — نویز AmneziaWG</b><small>لینک دوم «WARP-Pro» و زیپ Pro اضافه می‌شود؛ برای نت‌هایی که وایرگارد ساده را می‌بندند</small></span><span class="wp-sp"></span><button type="button" class="wp-q" data-help="wh-pro">?</button></label>
          <div class="wp-help" id="wh-pro" hidden style="margin-top:8px">مقادیر نویز عین BPB Pro: Jc=۵، Jmin=۵۰، Jmax=۱۰۰، S1=S2=۰، H1..H4=۱..۴. کلاینت‌های Amnezia/NekoBox/Streisand/Hiddify لینک Pro را می‌فهمند؛ بقیه از لینک عادی استفاده می‌کنند. برای Xray هم کانفیگ JSON با نویز knocker (quic) ساخته می‌شود.</div>
          <div class="wp-row2">
            <label class="wp-sel"><span>نوع اکانت:</span>
              <select id="warp-mode">
                <option value="auto">خودکار — اکانت جدا برای هر کاربر</option>
                <option value="manual">کلید دستی مشترک</option>
              </select>
            </label>
          </div>
          <div id="warp-manual-w" style="display:none;margin-top:11px">
            <label>کلید دستی — محتوای کامل wg.conf (PrivateKey و Addressها) را اینجا بچسبانید</label>
            <textarea id="warp-manual" rows="5" dir="ltr" style="margin-top:6px"></textarea>
            <div class="mut" id="warp-manual-ph" style="margin-top:4px"></div>
          </div>
          <div class="wp-row2" style="margin-top:14px">
            <button class="btn sm" id="wp-set-save">ذخیرهٔ تنظیمات</button>
            <button class="btn ghost sm" id="btn-warp-test">تست API وارپ</button>
          </div>
        </div>

        <!-- تب ۲: دسته‌ها -->
        <div class="panel-card wp-pane" data-wp="cats">
          <div class="wp-ph"><b>دسته‌های اندپوینت</b><span class="wp-sp"></span><button type="button" class="wp-q" data-help="wh-cats">?</button></div>
          <div class="wp-help" id="wh-cats" hidden>«عمومی» پیش‌فرض همهٔ کاربران است. برای هر اپراتور/اینترنت (مثلاً ایرانسل، همراه اول، شاتل) یک دستهٔ جدا بسازید و اندپوینت‌های مخصوص آن را بنویسید — هر خط یک اندپوینت، حداکثر ۱۰. بهترین اندپوینت هر اپراتور را با تب «اسکن» (با اینترنت همان اپراتور) پیدا کنید. انتخاب دسته‌های هر کاربر در تب «کاربران» است.</div>
          <div id="wc-tabs" style="display:flex;gap:6px;flex-wrap:wrap"></div>
          <div style="display:flex;gap:8px;align-items:center;margin-top:10px;flex-wrap:wrap"><b id="wc-cur" style="font-size:13px"></b><span class="wp-sp"></span><span id="wc-tools" style="display:none;gap:6px"><button class="btn ghost sm" id="wc-ren" style="font-size:11px">تغییر اسم</button><button class="btn ghost sm" id="wc-del" style="font-size:11px">حذف دسته</button></span></div>
          <div id="warp-ops" style="display:none"></div>
          <textarea id="warp-eps-ta" rows="6" dir="ltr" style="margin-top:8px" placeholder="162.159.192.1:2408"></textarea>
          <div class="mut wp-note">هر خط یک اندپوینت (IP:پورت) — خط اول در لینک اشتراک، همه در زیپ.</div>
          <div class="wp-row2"><button class="btn sm" id="btn-warp-save">ذخیرهٔ دسته</button></div>
        </div>

        <!-- تب ۳: کاربران -->
        <div class="panel-card wp-pane" data-wp="users">
          <div class="wp-ph"><b>کاربران و دسته‌هایشان</b><span id="warp-acc-count" class="mut" style="font-size:12px"></span><span class="wp-sp"></span><button type="button" class="wp-q" data-help="wh-users">?</button></div>
          <div class="wp-help" id="wh-users" hidden>روی اسم هر دسته بزنید تا برای آن کاربر روشن/خاموش شود (همان لحظه ذخیره می‌شود). در صفحهٔ اشتراک کاربر، برای هر دستهٔ روشن یک ردیف دانلود جدا می‌آید. اگر هیچ دسته‌ای روشن نباشد، «عمومی» می‌گیرد. کاربر باید «اکانت وارپ» داشته باشد — از دکمهٔ «ساخت اکانت» یا منوی ⋯.</div>
          <div class="wp-ulist" id="wp-users"><div class="wp-empty">در حال بارگذاری…</div></div>
          <div class="wp-hide">
            <div id="wc-user"></div>
            <button id="btn-warp-new">ساخت اکانت وارپ</button>
            <button id="btn-warp-revoke">ابطال</button>
            <table><tbody id="warp-accounts"></tbody></table>
          </div>
        </div>

        <!-- تب ۴: اسکن -->
        <div class="panel-card wp-pane" data-wp="scan" id="ws-box">
          <div class="wp-ph"><b>اسکن اندپوینت و پورت — با اینترنت خود کاربر</b><span class="wp-sp"></span><button type="button" class="wp-q" data-help="wh-scan">?</button></div>
          <div class="wp-help" id="wh-scan" hidden>با کلید اکانت وارپِ کاربر انتخاب‌شده، روی ۸ رنج IP و ۵۴ پورت، هندشیک واقعی WG و AWG (با نویز) زده می‌شود و بهترین‌ها با پینگ و درصد افت به همین‌جا برمی‌گردند. حدود ۱ دقیقه؛ روی اندروید (Termux)، ویندوز و لینوکس/مک. تست از سمت سرور بی‌معنی است — باید روی همان گوشی/سیستمی اجرا شود که قرار است وارپ وصل کند.</div>
          <div class="wp-uslot" data-slot="scan"></div>
          <button class="btn wp-big" id="ws-a-make"><svg class="icn"><use href="#i-zap"/></svg>ساخت دستور اسکن</button>
          <div class="wp-row2" style="margin-top:8px"><button class="btn ghost sm" id="ws-a-ref"><svg class="icn"><use href="#i-refresh"/></svg>دریافت نتایج</button><span class="mut" id="ws-a-msg" style="font-size:12px"></span></div>
          <div id="ws-a-cmds" style="display:none;margin-top:11px">
            <div id="ws-a-tabs" style="display:flex;gap:6px;flex-wrap:wrap"></div>
            <div dir="ltr" id="ws-a-code" class="wp-code"></div>
            <div class="wp-row2" style="margin-top:7px"><button class="btn sm" id="ws-a-copy"><svg class="icn"><use href="#i-copy"/></svg>کپی دستور</button><span class="mut" id="ws-a-hint" style="font-size:11.5px"></span></div>
            <details class="wp-acc"><summary>مراحل اجرا (۳ قدم)</summary>
              <ol class="mut" style="margin:0 18px 0 0;padding:0;line-height:1.9;font-size:12px">
                <li>فیلترشکن <b>روشن</b>؛ دستور را اجرا کنید تا اسکریپت از پنل دانلود شود.</li>
                <li>وقتی اسکریپت گفت، فیلترشکن را <b>خاموش</b> کنید و Enter بزنید.</li>
                <li>پایان اسکن: نتیجه خودکار به همین‌جا می‌آید (اگر پنل در دسترس نبود، فیلترشکن را روشن و Enter؛ یا کد GWS1 آخر را پایین بچسبانید).</li>
              </ol>
            </details>
          </div>
          <div id="ws-a-out" style="margin-top:13px"></div>
          <div id="ws-a-hist" style="margin-top:6px"></div>
          <details class="wp-acc" style="margin-top:12px"><summary>پنل از نت کاربر باز نمی‌شود؟ کد نتیجه (GWS1:…)</summary>
            <div>
              <textarea id="ws-a-paste" rows="3" dir="ltr" style="font-size:11px"></textarea>
              <button class="btn ghost sm" id="ws-a-imp" style="margin-top:6px">نمایش نتیجه</button>
            </div>
          </details>
        </div>

        <!-- تب ۵: فایل و QR -->
        <div class="panel-card wp-pane" data-wp="file">
          <div class="wp-ph"><b>فایل و QR برای یک کاربر</b><span class="wp-sp"></span><button type="button" class="wp-q" data-help="wh-file">?</button></div>
          <div class="wp-help" id="wh-file" hidden>زیپ شامل فایل‌های .conf وایرگارد/آمزیا + JSON ایکس‌ری + README است. کاربر می‌تواند همین را از صفحهٔ اشتراک خودش هم دانلود کند؛ این بخش برای وقتی است که می‌خواهید خودتان فایل یا QR را مستقیم بدهید.</div>
          <div class="wp-uslot" data-slot="file"></div>
          <div class="wp-row2">
            <label class="wp-sel"><span>نوع:</span>
              <select id="warp-build-mode">
                <option value="plain">عادی — WireGuard</option>
                <option value="pro">Pro — نویز AmneziaWG + Xray</option>
              </select>
            </label>
          </div>
          <div class="wp-row2">
            <button class="btn sm" id="btn-warp-build"><svg class="icn"><use href="#i-down"/></svg>ساخت و دانلود زیپ</button>
            <button class="btn ghost sm" id="btn-warp-qr"><svg class="icn"><use href="#i-qr"/></svg>QR لینک اول</button>
            <button class="btn ghost sm" id="btn-warp-copy"><svg class="icn"><use href="#i-copy"/></svg>کپی لینک اول</button>
          </div>
          <div class="mut" id="warp-build-msg" style="margin-top:8px;font-size:12px"></div>
        </div>

        <label class="wp-sel" id="wp-usel"><span>کاربر:</span><select id="warp-user-sel" style="min-width:200px;flex:1"></select></label>
      </div>
    </section>

    <section class="sec" id="sec-settings">
      <div class="locknote">
        <svg class="icn"><use href="#i-shield"/></svg>
        <span>پارت‌های فنی پنل (پورت‌ها، کانال تلگرام و توکن اشتراک) <b>قفل</b> شده‌اند و فقط نمایش داده می‌شوند. موارد قابل تغییر: <b>رمز پنل</b>، <b>${_k(244)}‌ها</b> و <b>آی‌پی‌های دلخواه</b>.</span>
      </div>
      <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(330px,1fr))">
        <div class="panel-card t3d">
          <h2><span class="hic"><svg class="icn"><use href="#i-key"/></svg></span>تغییر رمز پنل <span class="ln"></span></h2>
          <label>رمز جدید (حداقل ۵ کاراکتر)</label>
          <div class="pwrap-lg" style="display:flex;gap:8px;align-items:stretch">
            <div style="position:relative;flex:1">
              <input id="set-newpass" type="password" placeholder="رمز جدید" style="padding-left:46px">
              <button class="eye" id="set-eye" type="button" title="نمایش رمز"><svg class="icn"><use href="#i-eye"/></svg></button>
            </div>
            <button class="btn sm" id="btn-set-pass">ثبت رمز</button>
          </div>
          <div class="err" id="set-err"></div>
          <label style="margin-top:14px;display:block">نام کاربری ورود</label><div style="display:flex;gap:8px;align-items:stretch"><input id="set-newuser" type="text" placeholder="نام کاربری جدید" autocapitalize="off" style="flex:1"><button class="btn sm" id="btn-set-user">ثبت</button></div><div class="err" id="set-user-msg"></div><div class="note" style="margin-top:14px">ارتباط با سازنده: <a href="https://t.me/pedy_hekmat" target="_blank" rel="noopener" data-god-contact-handle>@pedy_hekmat</a></div>
        </div>
        <div class="panel-card t3d">
          <h2><span class="hic"><svg class="icn"><use href="#i-globe"/></svg></span>پورت‌ها <span class="ln"></span><span class="lockchip">قفل</span></h2>
          <label>پورت‌های TLS</label><div class="pgrid" id="ro-tlsports" style="margin-bottom:11px"></div>
          <label>پورت‌های بدون TLS</label><div class="pgrid" id="ro-plainports"></div>
        </div>
        <div class="panel-card t3d">
          <h2><span class="hic"><svg class="icn"><use href="#i-shield"/></svg></span>خروجی‌ها — ${_k(244)}‌ها <span class="ln"></span></h2>
          <label>${_k(247)} ها — برای بازکردن سایت‌هایی که پشت کلادفلرند (۴ مورد اول لیست = کانفیگ‌های خروجی، به ترتیب)</label>
          <div id="ed-${_k(39)}" style="margin-bottom:9px"></div>
          <div style="display:flex;gap:8px;align-items:center">
            <input id="add-${_k(160)}" placeholder="host یا host:port" dir="ltr" style="max-width:220px">
            <button class="btn ghost sm" id="btn-add-${_k(160)}">افزودن</button>
          </div>
          <div style="display:flex;gap:8px;align-items:center;margin-top:9px">
            <button class="btn sm" id="btn-save-${_k(39)}">ذخیره ${_k(244)}‌ها</button>
            <button class="btn ghost sm" id="btn-test-${_k(39)}">تست سلامت</button>
            <span class="mut" id="savep-msg"></span>
          </div>
          <div class="mut" id="test-${_k(39)}" style="margin-top:9px;white-space:pre-wrap;font-size:12px;line-height:1.9"></div>
          <div style="margin-top:16px;padding-top:13px;border-top:1px dashed var(--line)">
            <label style="display:flex;align-items:center;gap:7px"><svg class="icn" style="width:15px;height:15px;color:var(--accHi)"><use href="#i-zap"/></svg>مخزن آی‌پی‌های پرسرعت — <span id="rp-count">۱۰</span> آی‌پی آماده <span id="rp-cc" class="mut" style="margin-inline-start:6px">کشور خروجی غالب: هلند 🇳🇱</span></label>
            <div class="lg" style="margin-top:4px">هر آی‌پی با یک ضربه به پنل اضافه می‌شود؛ دکمه «تست» زمان اتصال واقعی را از سرور پنل اندازه می‌گیرد. سرورهای هلند با relay واقعی SNI تأیید شده‌اند (خروجی cf-ray=AMS) و روی اجرای تازه‌ی پنل، ۴ آی‌پی هلند + ۲ پشتیبان به‌صورت خودکار ثبت می‌شوند.</div>
            <div class="rpgrid" id="proxyrepo"></div>
            <div style="display:flex;gap:8px;align-items:center;margin-top:10px;flex-wrap:wrap">
              <button class="btn ghost sm" id="btn-repo-testall"><svg class="icn"><use href="#i-zap"/></svg>تست همه</button>
              <button class="btn ghost sm" id="btn-repo-addall"><svg class="icn"><use href="#i-plus"/></svg>افزودن همه</button>
              <span class="mut" id="repo-msg"></span>
            </div>
          </div>
          <label style="margin-top:14px;display:block">تست اتصال</label>
          <div style="display:flex;gap:8px;align-items:center">
            <input id="set-testip" placeholder="تست ${_k(247)} (host:port)" dir="ltr" style="max-width:210px">
            <button class="btn ghost sm" id="btn-test">تست اتصال</button>
            <span class="mut" id="test-result"></span>
          </div>
        </div>
        <div class="panel-card t3d">
          <h2><span class="hic"><svg class="icn"><use href="#i-zap"/></svg></span>آی‌پی تمیز — ورودی کاربران <span class="ln"></span></h2>
          <div class="lg" style="margin:-6px 0 12px">آی‌پی‌هایی که کاربر از آن‌ها به کلادفلر وصل می‌شود: آی‌پی‌های دلخواه (برای همه)، دسته‌های اپراتور (برای کاربرانِ هر اپراتور) و اسکنر برای پیدا کردنشان.</div>
          <div id="ipt-tabs" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px">
            <button type="button" class="btn sm" data-ipt="cus">آی‌پی‌های دلخواه</button>
            <button type="button" class="btn sm ghost" data-ipt="ops">دسته‌های اپراتور</button>
            <button type="button" class="btn sm ghost" data-ipt="scan">اسکنر</button>
          </div>
          <div class="ipt-pane" data-ipt="cus">
          <label style="margin-top:0;display:block">آی‌پی‌های دلخواه — هر آی‌پی یک لینک اضافه در اشتراک می‌سازد</label>
          <div id="ed-addresses" style="margin-bottom:9px"></div>
          <div style="display:flex;gap:8px;align-items:center">
            <input id="add-address" placeholder="آی‌پی یا دامنه" dir="ltr" style="max-width:220px">
            <button class="btn ghost sm" id="btn-add-address">افزودن</button>
          </div>
          <div style="display:flex;gap:8px;align-items:center;margin-top:9px">
            <button class="btn sm" id="btn-save-addresses">ذخیره آی‌پی‌ها</button>
            <span class="mut" id="savea-msg"></span>
          </div>
          </div>
          <div class="ipt-pane" data-ipt="ops" style="display:none">
          <div id="ipc-card">
            <label style="display:flex;align-items:center;gap:7px"><svg class="icn" style="width:15px;height:15px;color:var(--accHi)"><use href="#i-sim"/></svg>آی‌پی تمیز — دسته‌بندی اپراتورها</label>
            <div class="lg" style="margin-top:4px">برای هر اپراتور آی‌پی‌های تمیزش را جدا نگه دار. کاربری که اپراتور دارد و در فرمش «تعداد آی‌پی تمیز» انتخاب شده، با هر آپدیت اشتراک به همان تعداد آی‌پی <b>رندوم</b> از دستهٔ اپراتورش می‌گیرد — هر آی‌پی برای همهٔ پورت‌های کاربر یک کانفیگ اضافه. بقیهٔ کانفیگ‌ها و «آی‌پی‌های دلخواه» دست نمی‌خورند.</div>
            <div id="ipc-tabs" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:10px"></div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:11px;padding-top:9px;border-top:1px solid var(--line)">
              <b id="ipc-cur" style="font-size:13px"></b>
              <span style="flex:1"></span>
              <button class="btn ghost sm" id="ipc-ren" type="button">تغییر اسم</button>
              <button class="btn ghost sm" id="ipc-del" type="button" style="color:var(--bad,#f87171)">حذف دسته</button>
            </div>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:9px">
              <span class="mut" style="font-size:12px;white-space:nowrap">برچسب انگلیسی در اسم کانفیگ:</span>
              <input id="ipc-tag" dir="ltr" maxlength="16" placeholder="SHATEL" style="max-width:150px;text-transform:uppercase;font-family:ui-monospace,monospace">
              <span class="mut" id="ipc-tagex" dir="ltr" style="font-size:11.5px"></span>
            </div>
            <textarea id="ipc-ta" dir="ltr" rows="5" placeholder="104.17.42.18" style="width:100%;margin-top:8px;font-family:ui-monospace,monospace;font-size:12.5px"></textarea>
            <div class="lg" id="ipc-hint" style="margin-top:4px"></div>
            <div style="display:flex;gap:8px;align-items:center;margin-top:9px">
              <button class="btn sm" id="ipc-save" type="button" style="white-space:nowrap;flex:none">ذخیرهٔ دسته</button>
              <span class="mut" id="ipc-msg"></span>
            </div>
          </div>
          </div>
          <div class="ipt-pane" data-ipt="scan" style="display:none">
          <div>
            <label style="display:flex;align-items:center;gap:7px"><svg class="icn" style="width:15px;height:15px;color:var(--accHi)"><use href="#i-zap"/></svg>اسکنر آی‌پی تمیز — با اینترنت خودت</label>
            <div class="lg" style="margin-top:4px">اسکن داخل مرورگرِ تو اجرا می‌شود (نه روی سرور): از مخزن رنج‌های رسمی IPv4 کلادفلر نمونه‌گیری می‌شود و هر آی‌پی با اتصال واقعی TLS روی پورتی که انتخاب می‌کنی از نت خودت سنجیده می‌شود؛ سریع‌ترین‌ها بالای جدول می‌آیند. تیک بزن و مستقیم به «آی‌پی‌های دلخواه» اضافه کن — هر آی‌پی یک لینک اضافه در اشتراک می‌سازد (افزوده‌ها انتهای لیست می‌روند؛ سقف ۳۰).</div>
            <label style="margin-top:11px;display:block">منبع اسکن</label>
            <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap">
              <select id="scan-mode" style="color:var(--txt);border:1px solid var(--line);border-radius:10px;padding:7px 10px;background:transparent;font-size:12.5px;min-width:210px">
                <option value="list" selected>انتخاب از لیست رنج‌ها</option>
                <option value="custom">رنج دلخواه</option>
                <option value="random">رندوم از کل رنج‌های کلادفلر</option>
                <option value="ready">آی‌پی‌های آماده (پنل یا لیست خودت)</option>
              </select>
              <button class="btn ghost sm" id="btn-scan-rf" type="button">بازکردن فهرست رنج‌ها</button>
            </div>
            <div id="scan-rlist" style="display:none;margin-top:9px;border:1px solid var(--line);border-radius:12px;padding:11px 13px;max-height:230px;overflow:auto"></div>
            <div id="scan-wcustom" style="display:none;margin-top:9px">
              <input id="scan-ranges" placeholder="رنج دلخواه: 104.16.0.0/24, 172.64.0.0/13" dir="ltr" style="width:100%">
            </div>
            <div id="scan-wrandom" style="display:none;margin-top:9px" class="lg">برای هر کاندید، به‌صورت تصادفی یکی از ۱۵ رنج رسمی کلادفلر انتخاب و یک آی‌پی داخلش نمونه‌گیری می‌شود.</div>
            <div id="scan-wready" style="display:none;margin-top:9px">
              <select id="scan-rsrc" style="color:var(--txt);border:1px solid var(--line);border-radius:10px;padding:7px 10px;background:transparent;font-size:12.5px;min-width:240px;max-width:100%"></select>
              <textarea id="scan-ipl" dir="ltr" placeholder="104.16.1.1&#10;172.67.10.20" style="display:none;width:100%;min-height:90px;margin-top:8px;color:var(--txt);border:1px solid var(--line);border-radius:10px;padding:8px 10px;background:transparent;font-size:12.5px;resize:vertical"></textarea>
              <div class="lg" style="margin-top:4px">آی‌پی‌هایی که از قبل داری را دوباره با اینترنت خودت تست کن: آی‌پی‌های دلخواه پنل، هر دستهٔ اپراتور، یا لیستی که خودت می‌چسبانی (هر خط یک آی‌پی).</div>
            </div>
            <div id="scan-wn" style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:9px">
              <select id="scan-n" dir="ltr" style="color:var(--txt);border:1px solid var(--line);border-radius:10px;padding:7px 10px;background:transparent;font-size:12.5px;max-width:150px">
                <option value="200">200 کاندید</option>
                <option value="500" selected>500 کاندید</option>
                <option value="1000">1000 کاندید</option>
                <option value="2000">2000 کاندید</option>
                <option value="5000">5000 کاندید</option>
                <option value="custom">دلخواه…</option>
              </select>
              <input id="scan-nc" type="number" min="1" max="50000" placeholder="تعداد دلخواه (۱ تا ۵۰۰۰۰)" dir="ltr" style="display:none;width:200px">
            </div>
            <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:flex-end;margin-top:9px">
              <div><div class="mut" style="font-size:11.5px;margin-bottom:3px">پورت</div>
                <select id="scan-port" dir="ltr" style="color:var(--txt);border:1px solid var(--line);border-radius:10px;padding:7px 10px;background:transparent;font-size:12.5px">
                  <option value="443" selected>443</option><option value="2053">2053</option><option value="2083">2083</option><option value="2087">2087</option><option value="2096">2096</option><option value="8443">8443</option>
                </select></div>
              <div><div class="mut" style="font-size:11.5px;margin-bottom:3px">مهلت هر آی‌پی</div>
                <select id="scan-to" style="color:var(--txt);border:1px solid var(--line);border-radius:10px;padding:7px 10px;background:transparent;font-size:12.5px">
                  <option value="1500">۱٫۵ ثانیه (سریع)</option><option value="2500" selected>۲٫۵ ثانیه</option><option value="4000">۴ ثانیه (اینترنت کند)</option>
                </select></div>
              <div><div class="mut" style="font-size:11.5px;margin-bottom:3px">هم‌زمانی</div>
                <select id="scan-pool" style="color:var(--txt);border:1px solid var(--line);border-radius:10px;padding:7px 10px;background:transparent;font-size:12.5px">
                  <option value="16">۱۶ (گوشی ضعیف)</option><option value="32" selected>۳۲ (پیشنهادی)</option><option value="64">۶۴ (سریع‌تر؛ ممکن است چند آی‌پی سالم جا بماند)</option>
                </select></div>
            </div>
            <div style="display:flex;align-items:center;gap:8px;margin-top:10px;font-size:12.5px">
              <input type="checkbox" id="scan-2x" style="width:auto;margin:0">
              <label for="scan-2x" style="display:inline;margin:0;cursor:pointer;font-weight:400;font-size:12.5px">تأیید دومرحله‌ای — بهترین‌ها بعد از اسکن دو بار دیگر تست می‌شوند (دقیق‌تر، کمی کندتر)</label>
            </div>
            <div style="display:flex;gap:8px;align-items:center;margin-top:9px">
              <button class="btn sm" id="btn-scan-start">شروع اسکن</button>
              <button class="btn ghost sm" id="btn-scan-stop" style="display:none">توقف</button>
              <span class="mut" id="scan-msg"></span>
            </div>
            <div id="scan-barw" style="display:none;margin-top:9px;height:6px;background:var(--line);border-radius:99px;overflow:hidden"><div id="scan-bar" style="height:100%;width:0%;background:var(--acc);border-radius:99px;transition:width .15s"></div></div>
            <div id="scan-head" class="mut" style="margin-top:7px;direction:ltr;text-align:right"></div>
            <div id="scan-selbar" style="display:none;gap:8px;align-items:center;margin-top:8px;flex-wrap:wrap">
              <button class="btn ghost sm" id="btn-scan-selall" type="button">انتخاب همه</button>
              <button class="btn ghost sm" id="btn-scan-selnone" type="button">انتخاب هیچ</button>
              <button class="btn ghost sm" id="btn-scan-selinv" type="button">برعکس</button>
            </div>
            <div id="scan-res" style="margin-top:6px;max-height:260px;overflow:auto"></div>
            <div style="display:flex;gap:8px;align-items:center;margin-top:9px;flex-wrap:wrap">
              <button class="btn sm" id="btn-scan-add" style="display:none">افزودن انتخاب‌شده‌ها به آی‌پی‌های دلخواه</button>
              <button class="btn ghost sm" id="btn-scan-copy" style="display:none">کپی انتخاب‌شده‌ها</button>
              <button class="btn ghost sm" id="btn-scan-again" style="display:none">اسکن دوبارهٔ پیداشده‌ها</button>
            </div>
            <div id="ipc-scanrow" style="display:none;gap:8px;align-items:center;margin-top:9px;flex-wrap:wrap">
              <span class="mut" style="font-size:12px">ذخیره در دسته:</span>
              <select id="ipc-scan-cat" style="color:var(--txt);border:1px solid var(--line);border-radius:10px;padding:7px 10px;background:transparent;font-size:12.5px;min-width:150px"></select>
              <button class="btn sm" id="ipc-scan-apply" type="button">اعمال</button>
            </div>
          </div>
          </div>
        </div>
        <div class="panel-card t3d">
          <h2><span class="hic"><svg class="icn"><use href="#i-send"/></svg></span>کانال تلگرام <span class="ln"></span><span class="lockchip">قفل</span></h2>
          <div class="tgcard" style="margin-top:4px">
            <span class="tgi"><svg class="icn"><use href="#i-send"/></svg></span>
            <div>
              <div style="font-weight:800;font-size:13.5px">کانال پشتیبانی</div>
              <a id="ro-telegram" href="${z}" target="_blank" dir="ltr" style="font-size:12px">${z}</a>
            </div>
          </div>
          <div class="note" style="margin-top:12px">این لینک در صفحه ورود، داشبورد و صفحه اشتراک نمایش داده می‌شود و از تنظیمات قابل تغییر نیست.</div>
        </div>
        <div class="panel-card t3d">
          <h2><span class="hic"><svg class="icn"><use href="#i-link"/></svg></span>اشتراک مدیر <span class="ln"></span></h2>
          <label>لینک اشتراک کل (همه کاربران)</label>
          <div class="linkbox"><code id="set-suburl"></code><span class="cp" id="cp-suball"><svg class="icn"><use href="#i-copy"/></svg>کپی</span></div>
          <div class="note" style="margin-top:11px">این لینک را فقط برای خودتان نگه دارید؛ شامل ${_k(245)} همه کاربران فعال است.</div>
        </div>
        <div class="panel-card t3d">
          <h2><span class="hic"><svg class="icn"><use href="#i-info"/></svg></span>درباره پنل <span class="ln"></span></h2>
          <div class="sysrow"><span class="k">نام پنل</span><span class="v">GOD</span></div>
          <div class="sysrow"><span class="k">نسخه</span><span class="v">${N}</span></div>
          <div class="sysrow"><span class="k">موتور</span><span class="v">${_k(246)} over WebSocket</span></div>
          <div class="sysrow"><span class="k">اجرا روی</span><span class="v">Cloudflare Workers</span></div>
          <div class="sysrow"><span class="k">سهمیه درخواست روزانه</span><span class="v">۱۰۰٬۰۰۰</span></div>
          <div class="sysrow"><span class="k">سهمیه حجم KV</span><span class="v">۱ گیگابایت</span></div>
          <div class="sysrow"><span class="k">درخواست‌های امروز</span><span class="v" id="ab-req">…</span></div>
          <div class="sysrow"><span class="k">دیتاسنتر</span><span class="v" id="ab-colo">—</span></div>
          <div class="sysrow"><span class="k">مسیرهای مستقیم IP</span><span class="v" id="ab-entries">—</span></div>
          <div class="sysrow"><span class="k">تأخیر پاسخ پنل</span><span class="v" id="ab-ping">—</span></div>
          <div class="lg">راهنمای کشور و پینگ: کلادفلر خودکار و نزدیک‌ترین دیتاسنتر را به شما اختصاص می‌دهد (بسته به اپراتور، معمولاً هنگ‌کنگ یا اروپا). روی Cloudflare Workers امکان ثابت‌کردن کشور دیتاسنتر (مثلاً هلند) وجود ندارد — این محدودیت خودِ کلادفلر است، نه پنل. پینگ نمایش‌داده‌شده «بهترین از ۳ اندازه‌گیری» است تا نوسان شبکه عددها را خراب نکند؛ کیفیت اتصال کاربرانتان به اپراتور و مسیر بین‌الملل آن‌ها بستگی دارد.</div>
        </div>
      </div>
    </section>
  </main>
</div>

<!-- ================= مودال لینک‌ها ================= -->
<div class="mask hide" id="m-links">
  <div class="modal">
    <h3>${_k(245)}‌های <span id="ml-title" style="color:#7db4ff"></span></h3>
    <label>لینک اشتراک اختصاصی این کاربر (برای نرم‌افزارهای ${_k(254)})</label>
    <div class="linkbox"><code id="ml-sub" dir="ltr"></code><span class="cp" id="cp-sub"><svg class="icn"><use href="#i-copy"/></svg>کپی</span></div>
    <label style="margin-top:6px">UUID کاربر</label>
    <div class="linkbox"><code id="ml-uuid" dir="ltr"></code><span class="cp" id="cp-uuid"><svg class="icn"><use href="#i-copy"/></svg>کپی</span></div>
    <div style="display:flex;gap:8px;margin:9px 0 13px;flex-wrap:wrap">
      <a class="btn ghost sm" id="ml-web" target="_blank"><svg class="icn"><use href="#i-out"/></svg>صفحه اشتراک</a>
      <button class="btn ghost sm" id="ml-copyall"><svg class="icn"><use href="#i-copy"/></svg>کپی همه لینک‌ها</button>
      <button class="btn ghost sm" id="ml-subqr"><svg class="icn"><use href="#i-qr"/></svg>QR اشتراک</button>
    </div>
    <div id="ml-list"></div>
    <div class="qrwrap hide" id="ml-qr"></div>
    <div class="mfoot"><button class="btn ghost" id="ml-close">بستن</button></div>
  </div>
</div>

<!-- ================= مودال ویرایش ================= -->
<div class="mask hide" id="m-edit">
  <div class="modal">
    <h3>ویرایش کاربر <span id="ed-name" style="color:#7db4ff"></span></h3>

    <div class="fgrp">
      <div class="fgtitle"><span class="fnum">۱</span><svg class="icn"><use href="#i-user"/></svg>مشخصات کاربر</div>
      <div class="frow f2">
        <div><label>نام کاربری</label><input id="ed-name-inp" dir="ltr" disabled></div>
        <div><label>یادداشت (اختیاری)</label><input id="ed-note" placeholder="مثلاً: مخصوص گوشی علی"></div>
      </div>
    </div>

    <div class="fgrp" id="ed-node-grp" style="display:none"><div class="fgtitle">ورکر (نود)</div><div class="frow"><div><label>این کاربر به کدام ورکر وصل باشد؟</label><select id="ed-node" dir="ltr" style="width:100%"></select></div></div></div>

    <div class="fgrp">
      <div class="fgtitle"><span class="fnum">۲</span><svg class="icn"><use href="#i-sim"/></svg>اپراتور و اثر انگشت TLS</div>
      <div class="frow f2">
        <div>
          <label>سیم‌کارت / اپراتور (اختیاری)</label>
          <div class="pkfield" id="ed-op"></div>
        </div>
        <div>
          <label>اثر انگشت TLS (فینگرپرینت)</label>
          <div class="pkfield" id="ed-fp"></div>
        </div>
          <div id="ed-ipnw" style="display:none;margin-top:12px">
            <label id="ed-ipnl">تعداد آی‌پی تمیز</label>
            <div class="ipc-chips" id="ed-ipn" style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;max-width:420px"></div>
            <div class="lg" id="ed-ipnh" style="margin-top:5px"></div>
          </div>

      </div>
      <div class="frow" style="margin-top:12px"><label class="chk"><input type="checkbox" id="ed-frag"> ${_k(251)} TLS — در لینک کاربر ثبت می‌شود و کلاینت خودکار اعمال می‌کند</label></div><div class="lg">اپراتور به‌عنوان <b>برچسب</b> روی کاربر ثبت می‌شود (در جدول و صفحه اشتراک دیده می‌شود؛ اسم کانفیگ‌ها پیش‌فرض می‌ماند و فقط کانفیگ‌های اضافهٔ آی‌پی تمیز اسم اپراتور را دارند). اثر انگشت TLS هم مثل پنل‌های حرفه‌ای انتخاب می‌شود — کروم، فایرفاکس، سافاری، iOS، اندروید، اج یا تصادفی — و در لینک‌ها با پارامتر <b>fp</b> اعمال می‌شود. اتصال همیشه از دامنه خودِ کلادفلر انجام می‌گیرد.</div>
    </div>

    <div class="fgrp">
      <div class="fgtitle"><span class="fnum">۳</span><svg class="icn"><use href="#i-db"/></svg>حجم و مدت اعتبار</div>
      <div class="frow f2">
        <div>
          <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="ed-unlimited"> حجم نامحدود</label>
          <div style="display:flex;gap:8px"><input id="ed-quota" type="number" min="0" step="any" placeholder="حجم" dir="ltr"><div class="pkfield" id="ed-unit" style="max-width:148px;flex-shrink:0"></div></div>
        </div>
        <div>
          <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="ed-noexpiry"> بدون انقضا</label>
          <div style="display:flex;gap:8px">
            <input id="ed-days" type="number" min="0" placeholder="روز" dir="ltr">
            <input id="ed-hours" type="number" min="0" placeholder="ساعت" dir="ltr">
            <input id="ed-mins" type="number" min="0" placeholder="دقیقه" dir="ltr">
          </div>
        </div>
        <div>
          <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="ed-hold"> شروع انقضا از اولین اتصال</label>
          <div style="display:flex;gap:8px">
            <input id="ed-hold-days" type="number" min="0" placeholder="روز" dir="ltr" disabled>
            <input id="ed-hold-hours" type="number" min="0" placeholder="ساعت" dir="ltr" disabled>
            <input id="ed-hold-mins" type="number" min="0" placeholder="دقیقه" dir="ltr" disabled>
          </div>
        </div>
      </div>
    </div>

    <div class="fgrp">
      <div class="fgtitle"><span class="fnum">۴</span><svg class="icn"><use href="#i-zap"/></svg>سرعت، پورت‌ها و تعداد افراد</div>
      <div class="frow f3">
        <div>
          <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="ed-nospeed"> سرعت نامحدود</label>
          <input id="ed-speed" type="number" min="0" step="any" placeholder="محدودیت سرعت (مگابیت بر ثانیه)" dir="ltr">
        </div>
        <div>
          <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="ed-allports"> همه پورت‌ها</label>
          <div class="pgrid" id="ed-ports"></div>
        </div>
        <div>
          <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="ed-enabled"> کاربر فعال باشد</label>
          <label>حداکثر اتصال همزمان (تعداد افراد)</label>
          <input id="ed-maxconn" type="number" min="1" max="50" value="10" dir="ltr" title="چند نفر می‌توانند همزمان با این ${_k(245)} وصل باشند">
        </div>
      </div>
      <div class="lg">راهنما: حجم = سقف مصرف کل (آپلود + دانلود). انقضا = مهلت استفاده. سرعت به‌ازای هر کاربر اعمال می‌شود. «تعداد افراد» یعنی حداکثر چند نفر (بر اساس IP یکتا) همزمان با این ${_k(245)} مجازند — هر نفر ممکن است چندین اتصال همزمان باز کند و شمارش دقیقاً بر پایه‌ی نفر است، نه تعداد اتصال. تعداد متصلینِ لحظه‌ای در جدول کاربران و صفحه اشتراک نمایش داده می‌شود. اگر پورت‌های خاصی انتخاب شوند، اتصال فقط از همان پورت‌ها پذیرفته می‌شود.</div>
    </div>

    <div class="err" id="ed-err"></div>
    <div class="mfoot"><button class="btn" id="btn-ed-save"><svg class="icn"><use href="#i-check"/></svg>ذخیره تغییرات</button><button class="btn ghost" id="ed-close">انصراف</button></div>
  </div>
</div>

<!-- ================= مودال تأیید ================= -->
<div class="mask hide" id="m-confirm">
  <div class="modal" style="width:430px">
    <h3>تأیید عملیات</h3>
    <div class="note" id="mc-text"></div>
    <div class="mfoot"><button class="btn danger" id="mc-yes">بله، انجام بده</button><button class="btn ghost" id="mc-no">انصراف</button></div>
  </div>
</div>

<!-- ================= انتخابگر سفارشی (شیت) ================= -->
<div class="pks-mask" id="pks-mask"><div class="pks" id="pks-box"></div></div>

<div id="toast" class="hide"></div>

<script>${QR_LIB}

// multibyte support
!function() {

  qrcode.stringToBytesFuncs['UTF-8'] = function(s) {
    // http://stackoverflow.com/questions/18729405/how-to-convert-utf8-string-to-byte-array
    function toUTF8Array(str) {
      var utf8 = [];
      for (var i=0; i < str.length; i++) {
        var charcode = str.charCodeAt(i);
        if (charcode < 0x80) utf8.push(charcode);
        else if (charcode < 0x800) {
          utf8.push(0xc0 | (charcode >> 6),
              0x80 | (charcode & 0x3f));
        }
        else if (charcode < 0xd800 || charcode >= 0xe000) {
          utf8.push(0xe0 | (charcode >> 12),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
        // surrogate pair
        else {
          i++;
          // UTF-16 encodes 0x10000-0x10FFFF by
          // subtracting 0x10000 and splitting the
          // 20 bits of 0x0-0xFFFFF into two halves
          charcode = 0x10000 + (((charcode & 0x3ff)<<10)
            | (str.charCodeAt(i) & 0x3ff));
          utf8.push(0xf0 | (charcode >>18),
              0x80 | ((charcode>>12) & 0x3f),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
      }
      return utf8;
    }
    return toUTF8Array(s);
  };

}();

(function (factory) {
  if (typeof define === 'function' && define.amd) {
      define([], factory);
  } else if (typeof exports === 'object') {
      module.exports = factory();
  }
}(function () {
    return qrcode;
}));
</script>
<script>(function () {
  var S = { session: null, users: [], tlsPorts: [], plainPorts: [], editName: null, confirmCb: null, filter: '', ops: {}, fps: {}, host: '' };

  function $(id) { return document.getElementById(id); }
  function show(v) { ['view-login', 'view-app'].forEach(function (x) { $(x).classList.add('hide'); }); $(v).classList.remove('hide'); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function ic(n) { return '<svg class="icn" aria-hidden="true"><use href="#i-' + n + '"></use></svg>'; }
  function faN(n) { try { return (+n || 0).toLocaleString('fa-IR'); } catch (e) { return String(n); } }
  var tT;
  function toast(m) { var t = $('toast'); t.textContent = m; t.classList.remove('hide'); clearTimeout(tT); tT = setTimeout(function () { t.classList.add('hide'); }, 2600); }
  function copy(txt, msg) {
    var fb = function () { var ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { toast(msg || 'کپی شد'); }, function () { fb(); toast(msg || 'کپی شد'); });
    else { fb(); toast(msg || 'کپی شد'); }
  }
  function api(m, p, body, cb) {
    fetch(p, { method: m, headers: body ? { 'content-type': 'application/json' } : {}, body: body ? JSON.stringify(body) : null })
      .then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }, function () { return { s: r.status, j: {} }; }); })
      .then(function (o) { if (o.s === 401 && p !== '/api/login') { show('view-login'); return; } cb(o.j, o.s); })
      .catch(function () { toast('خطای شبکه'); });
  }

  /* ---------- انتخابگر سفارشی (شیت مدرن — جایگزین dropdown خاموش سیستم) ---------- */
  var PK_OPS = {
    mci: { fa: 'همراه اول', ic: 'sim', sub: 'MCI — خط اپراتور اول' },
    irancell: { fa: 'ایرانسل', ic: 'sim', sub: 'Irancell — خط اپراتور دوم' },
    rightel: { fa: 'رایتل', ic: 'sim', sub: 'Rightel — خط مخصوص رایتل' },
    mkb: { fa: 'مخابرات', ic: 'server', sub: 'TIC — خط ثابت مخابرات' },
    fiber: { fa: 'فیبر نوری', ic: 'zap', sub: 'FTTH — اینترنت پرسرعت فیبر' },
    modem: { fa: 'مودم TD-LTE', ic: 'wifi', sub: 'اینترنت بی‌سیم ثابت' }
  };
  var PK_FPS = {
    chrome: { fa: 'کروم (Chrome)', ic: 'globe', sub: 'پیشنهاد پنل — سازگار با همه سرویس‌ها' },
    firefox: { fa: 'فایرفاکس (Firefox)', ic: 'globe', sub: 'مخصوص مرورگر فایرفاکس' },
    safari: { fa: 'سافاری (Safari)', ic: 'globe', sub: 'مرورگر اپل' },
    ios: { fa: 'آیفون (iOS)', ic: 'user', sub: 'مناسب کلاینت‌های آیفون (${_k(250)}، ${_k(255)})' },
    android: { fa: 'اندروید (Android)', ic: 'user', sub: 'مناسب ${_k(248)} و ${_k(256)} اندروید' },
    edge: { fa: 'اج (Edge)', ic: 'globe', sub: 'مرورگر مایکروسافت اج' },
    random: { fa: 'تصادفی (Random)', ic: 'refresh', sub: 'هر بار یک اثر انگشت متفاوت' }
  };
  function pkDef(kind) {
    if (kind === 'op') {
      var items = [{ v: '', fa: 'پیش‌فرض — بدون اپراتور خاص', sub: 'برای همه سیم‌کارت‌ها و خطوط', ic: 'globe' }];
      var src = S.ops && Object.keys(S.ops).length ? S.ops : PK_OPS;
      Object.keys(src).forEach(function (k) { items.push({ v: k, fa: (src[k] || {}).fa || k, sub: (PK_OPS[k] || {}).sub || ('خط مخصوص ' + ((src[k] || {}).fa || k)), ic: (PK_OPS[k] || {}).ic || 'sim' }); });
      return { title: 'انتخاب سیم‌کارت / اپراتور', items: items };
    }
    if (kind === 'fp') {
      var src2 = S.fps && Object.keys(S.fps).length ? S.fps : PK_FPS;
      var items2 = [];
      Object.keys(src2).forEach(function (k) { items2.push({ v: k, fa: (src2[k] || {}).fa || k, sub: (PK_FPS[k] || {}).sub || '', ic: (PK_FPS[k] || {}).ic || 'fp' }); });
      return { title: 'انتخاب اثر انگشت TLS', items: items2 };
    }
    return { title: 'انتخاب واحد حجم', items: [
      { v: '1073741824', fa: 'گیگابایت (GB)', sub: 'مناسب حجم‌های ماهانه — پیشنهاد پنل', ic: 'unit' },
      { v: '1048576', fa: 'مگابایت (MB)', sub: 'برای حجم‌های کوچک تست', ic: 'unit' },
      { v: '1099511627776', fa: 'ترابایت (TB)', sub: 'برای حجم‌های خیلی بزرگ', ic: 'unit' }
    ] };
  }
  function pkRender(el) {
    var v = el.value || '';
    var items = el._items || [];
    var cur = null;
    for (var k = 0; k < items.length; k++) if (items[k].v === v) cur = items[k];
    var lbl = el.querySelector('.pklbl');
    var pi = el.querySelector('.pkic');
    if (!lbl || !pi) return;
    if (cur) { lbl.textContent = cur.fa; lbl.classList.remove('ph'); pi.innerHTML = ic(cur.ic || 'sim'); }
    else { lbl.textContent = el._ph || '—'; lbl.classList.add('ph'); }
  }
  function pkSet(el, v) { el.value = v; pkRender(el); }
  function pkLabel(el) {
    var items = el._items || [];
    for (var k = 0; k < items.length; k++) if (items[k].v === (el.value || '')) return items[k].fa;
    return '';
  }
  function pkFill(el, kind, val) {
    var d = pkDef(kind);
    el._items = d.items;
    pkSet(el, val === undefined ? (el.value || (d.items[0] ? d.items[0].v : '')) : val);
  }
  var PK_CUR = null;
  function pkClose() {
    var m = $('pks-mask'); if (m) m.classList.remove('show');
    if (PK_CUR) PK_CUR.classList.remove('open');
    PK_CUR = null;
  }
  function pkOpen(el) {
    var d = pkDef(el._kind);
    PK_CUR = el;
    var box = $('pks-box'); if (!box) return;
    var h = '<div class="pks-grip"></div><div class="pks-hd"><b>' + esc(d.title) + '</b><span class="sp"></span><span class="pkx" id="pks-x">' + ic('x') + '</span></div>';
    d.items.forEach(function (it) {
      var sel = it.v === (el.value || '');
      h += '<div class="pkopt' + (sel ? ' sel' : '') + '" data-v="' + esc(String(it.v)) + '"><span class="pkic">' + ic(it.ic || 'sim') + '</span><span class="pkt"><b>' + esc(it.fa) + '</b>' + (it.sub ? '<span>' + esc(it.sub) + '</span>' : '') + '</span>' + (sel ? '<span class="pkck">' + ic('check') + '</span>' : '') + '</div>';
    });
    box.innerHTML = h;
    $('pks-mask').classList.add('show');
    el.classList.add('open');
    box.querySelectorAll('.pkopt').forEach(function (o) {
      o.addEventListener('click', function () {
        var v = o.getAttribute('data-v');
        pkSet(el, v);
        pkClose();
        if (el._onChange) el._onChange(v);
      });
    });
    var x = $('pks-x'); if (x) x.onclick = pkClose;
  }
  function pkInit(el, kind, ph, onChange) {
    if (!el) return;
    el._kind = kind; el._ph = ph || '—'; el._onChange = onChange || null; el._items = [];
    el.innerHTML = '<span class="pkic">' + ic('sim') + '</span><span class="pklbl ph">' + esc(el._ph) + '</span><span class="pkchev">' + ic('chev') + '</span>';
    el.addEventListener('click', function () { pkOpen(el); });
  }
  $('pks-mask').addEventListener('click', function (e) { if (e.target === this) pkClose(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') pkClose(); });

  /* ---------- مخزن آی‌پی‌های پرسرعت (کشور خروجی: هلند 🇳🇱) ----------
   * سرورهای هلند با relay واقعی SNI تأیید شده‌اند (cf-ray=AMS)؛
   * سرورهای SoftEther ژاپن حذف شدند چون relay نیستند و در مسابقه اتصال ترافیک را خراب می‌کنند */
  var IPREPO = [
    { h: 'proxyip.nl.cmliussss.net', fa: 'هلند — مخزن چرخشی (۲۵ سرور NL)' },
    { h: '178.62.206.22', fa: 'هلند — DigitalOcean آمستردام' },
    { h: '46.30.41.73', fa: 'هلند — Iron Hosting' },
    { h: '185.130.224.105', fa: 'هلند — Hostkey' },
    { h: '147.45.117.151', fa: 'هلند — مخزن NL' },
    { h: '147.90.11.46', fa: 'هلند — مخزن NL' },
    { h: 'proxyip.cmliussss.net', fa: 'پروژه CM — جهانی (پشتیبان)' },
    { h: 'proxyip.sg.cmliussss.net', fa: 'پروژه CM — سنگاپور' },
    { h: '${_k(160)}.jp.${_k(257)}.net', fa: 'پروژه CM — ژاپن' },
    { h: '${_k(160)}.fxxk.dedyn.io', fa: 'پروژه CM — جهانی' }
  ];
  function curProxyList() { return (S.session && S.session.settings && S.session.settings.${_k(39)}) || []; }
  function applyProxyList(list) {
    if (S.session && S.session.settings) S.session.settings.${_k(39)} = list;
    edProxy.set(list);
    renderRepo();
  }
  function saveProxyList(list, okMsg) {
    api('POST', '/api/settings', { ${_k(39)}: list }, function (j, s2) {
      if (s2 === 200) { applyProxyList(j.${_k(39)} || list); fetchGeo(); if (okMsg) toast(okMsg); }
      else { var m = $('repo-msg'); if (m) m.textContent = (j && j.error) || 'خطا در ذخیره'; toast((j && j.error) || 'خطا در ذخیره ${_k(244)}‌ها'); }
    });
  }
  function renderRepo() {
    var g = $('proxyrepo'); if (!g) return;
    var cur = curProxyList();
    var cnt = $('rp-count'); if (cnt) cnt.textContent = faN(IPREPO.length);
    /* چیپ کشور خروجی غالب: هلند 🇳🇱 */
    var ccEl = $('rp-cc');
    if (ccEl) {
      var nlCount = cur.filter(function (h) { return GEO[h] && GEO[h].cc === 'NL'; }).length;
      var firstG = cur.length && GEO[cur[0]] ? GEO[cur[0]] : null;
      ccEl.innerHTML = firstG && firstG.cc ? ('کشور خروجی غالب: <b dir="ltr">' + (firstG.flag || '') + ' ' + esc(firstG.fa || firstG.cc) + '</b>' + (nlCount ? ' — ' + faN(nlCount) + ' سرور هلند فعال' : '')) : 'کشور خروجی غالب: هلند 🇳🇱';
    }
    g.innerHTML = '';
    IPREPO.forEach(function (r) {
      var inList = cur.indexOf(r.h) > -1;
      var geo = GEO[r.h] || null;
      var d = document.createElement('div');
      d.className = 'rpit' + (inList ? ' in' : '');
      d.innerHTML = '<span class="rpi">' + ic('shield') + '</span><span class="rpt"><b>' + (geo && geo.flag ? '<i class="rpfl" title="' + esc(geo.fa || geo.cc) + '">' + geo.flag + '</i> ' : '') + esc(r.h) + '</b><span>' + (geo && geo.fa && geo.cc ? esc(geo.fa) + ' — ' : '') + esc(r.fa) + '</span></span>';
      var b = document.createElement('button'); b.className = 'rpa'; b.type = 'button';
      if (inList) { b.textContent = 'در پنل ✓'; }
      else {
        b.textContent = '+ افزودن';
        b.onclick = function () { var list = curProxyList().slice(); list.push(r.h); b.textContent = '…'; saveProxyList(list, 'آی‌پی به ${_k(244)}‌ها اضافه و ذخیره شد'); };
      }
      d.appendChild(b);
      g.appendChild(d);
    });
  }
  /* ---------- جغرافیای ${_k(247)}ها از سرور (فلگ + کشور) ---------- */
  var GEO = {};
  var geoTimer = null;
  function fetchGeo() {
    clearTimeout(geoTimer);
    geoTimer = setTimeout(function () {
      var hosts = curProxyList().slice();
      IPREPO.forEach(function (r) { if (hosts.indexOf(r.h) < 0) hosts.push(r.h); });
      hosts = hosts.filter(Boolean).slice(0, 40);
      if (!hosts.length) return;
      api('POST', '/api/geoip', { hosts: hosts }, function (j) {
        if (j && j.geo) { GEO = j.geo || {}; renderRepo(); edProxy.set(curProxyList()); }
      });
    }, 250);
  }
  function fmtB(n) {
    n = +n || 0; var u = ['B', 'KB', 'MB', 'GB', 'TB', 'PB'], i = 0;
    while (Math.abs(n) >= 1024 && i < u.length - 1) { n /= 1024; i++; }
    return (i === 0 ? n : n.toFixed(2)) + ' ' + u[i];
  }
  function fmtDate(ts) {
    if (!ts) return '—';
    try { return new Date(ts).toLocaleDateString('fa-IR') + ' ' + new Date(ts).toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }); } catch (e) { return new Date(ts).toISOString().slice(0, 16).replace('T', ' '); }
  }
  function fmtLeft(ts) {
    if (!ts) return '∞';
    var ms = ts - Date.now();
    if (ms <= 0) return 'منقضی شده';
    var m = Math.floor(ms / 60000), d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), mm = m % 60;
    var out = [];
    if (d) out.push(d + ' روز');
    if (h) out.push(h + ' ساعت');
    if (mm && !d) out.push(mm + ' دقیقه');
    return out.length ? out.join(' و ') + ' مانده' : 'کمتر از یک دقیقه';
  }

  /* ---------- ساعت زنده سرور ---------- */
  function tickClock() {
    var s;
    try { s = new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }); }
    catch (e) { s = new Date().toTimeString().slice(0, 8); }
    var a = $('dash-clock'), b = $('si-time'), c = $('login-clock');
    if (a) a.textContent = s;
    if (b) b.textContent = s;
    if (c) c.textContent = s;
    var ds = '';
    try { ds = new Date().toLocaleDateString('fa-IR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }); } catch (e) {}
    if (ds && ds !== tickClock.__d) {
      tickClock.__d = ds;
      document.querySelectorAll('[data-fadate]').forEach(function (el) { el.textContent = ds; });
    }
  }
  setInterval(tickClock, 1000);

  /* ---------- پینگ زنده پنل (RTT واقعی شبکه با Performance Timing + کد کولو) ----------
   * قبلاً کل طول fetch (شامل DNS/TLS سرد و هندلر) اندازه گرفته می‌شد؛ حالا
   * responseStart-requestStart فقط RTT واقعی شبکه را می‌دهد — عدد پایین‌تر و صادقانه‌تر */
  function pingOnce() {
    return new Promise(function (resolve) {
      var t0 = performance.now();
      fetch('/health?_p=' + Date.now() + Math.random().toString(36).slice(2, 6), { cache: 'no-store' }).then(function (r) {
        return r.json().then(function (j) { resolve({ ms: Math.max(1, Math.round(performance.now() - t0)), colo: j && j.colo || '' }); }, function () { resolve({ ms: Math.max(1, Math.round(performance.now() - t0)), colo: '' }); });
      }).catch(function () { resolve({ ms: -1, colo: '' }); });
    });
  }
  function pingPanel() {
    /* سه اندازه‌گیری پشت‌سرهم؛ کمترین = پینگ واقعی شبکه بدون نوسان */
    Promise.all([pingOnce(), pingOnce(), pingOnce()]).then(function (rs) {
      var ok = rs.filter(function (x) { return x.ms > 0; });
      if (!ok.length) { ['si-ping', 'ab-ping'].forEach(function (id) { var el = $(id); if (el) el.innerHTML = '<span class="stt off">ناموفق</span>'; }); return; }
      var ms = Math.min.apply(null, ok.map(function (x) { return x.ms; }));
      var colo = '';
      ok.forEach(function (x) { if (x.colo) colo = x.colo; });
      try {
        /* RTT واقعی از PerformanceResourceTiming — فقط اندازه‌گیری‌های تازه (۶۰s اخیر) */
        var now = performance.now();
        var rtts = performance.getEntriesByType('resource').filter(function (e) { return e.name.indexOf('/health?_p=') > -1 && e.requestStart > 0 && e.responseStart > e.requestStart && now - e.startTime < 65000; }).map(function (e) { return Math.round(e.responseStart - e.requestStart); });
        if (rtts.length) ms = Math.min(ms, Math.min.apply(null, rtts));
      } catch (e) {}
      var cls = ms < 150 ? 'on' : (ms < 350 ? 'exp' : 'off');
      var q = cls === 'on' ? 'عالی' : (cls === 'exp' ? 'متوسط' : 'دور');
      var txt = faN(ms) + ' میلی‌ثانیه — بهترین از ۳ (' + q + ')' + (colo ? ' · کولو ' + colo : '');
      ['si-ping', 'ab-ping'].forEach(function (id) { var el = $(id); if (el) el.innerHTML = '<span class="stt ' + cls + '">' + txt + '</span>'; });
    });
  }
  setInterval(pingPanel, 60000);

  /* ---------- سهمیه‌های کلادفلر (درخواست‌ها + حجم KV + عملیات) ----------
   * سه رنگ: زیر ۶۰٪ سبز (آزاد) — ۶۰ تا ۸۵٪ زرد (مصرف متوسط) — بالای ۸۵٪ قرمز (کم مانده) */
  function qCls(p) { return p >= 85 ? 'bad' : (p >= 60 ? 'warn' : 'ok'); }
  function qTxt(c) { return c === 'bad' ? 'کم مانده' : (c === 'warn' ? 'مصرف متوسط' : 'آزاد'); }
  var _qTimer = null, _qEnd = 0;
  var _d1retry13 = 0;
  function setBar(p, used, lim, fmt, force) {
    var pct = lim > 0 ? Math.min(100, Math.round((used || 0) * 100 / lim)) : 0;
    var c = qCls(pct);
    if (force) { if (force.cls) c = force.cls; if (typeof force.pct === 'number') pct = force.pct; }
    var bar = $('qb-' + p);
    if (bar) { bar.className = c; bar.style.width = (pct > 0 ? Math.max(2.5, pct) : 0) + '%'; }
    var v = $('qv-' + p);
    if (v) v.textContent = fmt(used || 0) + ' / ' + fmt(lim);
    var st = $('qs-' + p);
    if (st) { st.className = 'qst ' + c; st.textContent = (force && force.txt) || qTxt(c); }
    var pc = $('qp-' + p);
    if (pc) { pc.className = 'qpct ' + c; pc.textContent = faN(pct) + '٪'; }
    return pct;
  }
  function renderQuota(j) {
    if (!j || typeof j !== 'object') return;
    var dead = !!j.kvWriteDead;
    setBar('req', j.requests && j.requests.used, (j.requests && j.requests.limit) || 100000, faN);
    setBar('kv', j.kv && j.kv.bytes, (j.kv && j.kv.limit) || 1073741824, fmtB);
    setBar('wr', j.ops && j.ops.writes, (j.ops && j.ops.writeLimit) || 1000, faN, dead ? { cls: 'bad', pct: 100, txt: 'تمام شده' } : null);
    setBar('rd', j.ops && j.ops.reads, (j.ops && j.ops.readLimit) || 100000, faN);
    /* fix-13f: سهمیه‌های D1 پنل + نودها — همان سبک سهمیه‌ها */
    function qDead(p, pend) {
      var v = $('qv-' + p), st2 = $('qs-' + p), pc = $('qp-' + p), b = $('qb-' + p);
      if (v) v.textContent = '— / —';
      if (st2) { st2.className = pend ? 'qst warn' : 'qst bad'; st2.textContent = pend ? 'بررسی مجدد…' : 'D1 قطع'; }
      if (pc) { pc.className = pend ? 'qpct warn' : 'qpct bad'; pc.textContent = '—'; }
      if (b) { b.className = pend ? 'warn' : 'bad'; b.style.width = '0%'; }
    }
    var dj = j.d1;
    if (dj && dj.ok) {
      setBar('d1w', dj.today && dj.today.rowsWritten, dj.writeLimit || 100000, faN);
      setBar('d1r', dj.today && dj.today.rowsRead, dj.readLimit || 5000000, faN);
      var d1t = $('qv-d1t');
      if (d1t) d1t.textContent = fmtB(dj.totalUp || 0) + ' ↑ · ' + fmtB(dj.totalDown || 0) + ' ↓';
    } else {
      var pend13 = _d1retry13 < 3;
      qDead('d1w', pend13); qDead('d1r', pend13);
      var d1t2 = $('qv-d1t');
      if (d1t2) d1t2.textContent = '—';
      /* fix-13i: تا ۳ تلاش دیگر (خطای گذرا) — فقط بعد از ۳ شکست پیاپی «قطع» واقعی */
      if (pend13) { _d1retry13++; setTimeout(loadStats, _d1retry13 * 3000); }
    }
    /* fix-13g: آمار نودها به صفحهٔ اختصاصی «نودها» منتقل شد */
    /* منبع داده: شمارش دقیق کلادفلر یا برآورد پنل */
    var scchip = $('q-srcchip');
    if (scchip) scchip.textContent = j.source === 'cloudflare' ? 'داده دقیق کلادفلر' : 'برآورد پنل';
    var srcnote = $('q-srcnote');
    if (srcnote) srcnote.textContent = j.source === 'cloudflare' ? 'شمارش دقیق از GraphQL کلادفلر — کل اکانت، همه‌ی ورکرها' : 'شمارش شامل ترافیک خود پنل هم می‌شود — اعداد تقریبی و زنده‌اند';
    /* هشدار تمام‌شدن واقعی سهمیه نوشتن KV */
    var bn = $('q-banner');
    if (bn) {
      if (dead) {
        var wrU = (j.ops && j.ops.writes) || 0, wrL = (j.ops && j.ops.writeLimit) || 1000;
        bn.innerHTML = ic('zap') + '<span>سهمیه نوشتن KV امروز <b>واقعاً تمام شده</b> — <b>' + faN(wrU) + ' از ' + faN(wrL) + '</b> (شمارش دقیق کلادفلر). تا بازنشانی <b class="qb-cd">--:--:--</b> ذخیره تنظیمات / ساخت و ویرایش کاربر کار نمی‌کند؛ خواندن، اشتراک و ${_k(258)} کاملاً سالم‌اند. ریست: ۰۰:۰۰ UTC (۰۳:۳۰ بامداد تهران).</span>';
        bn.style.display = 'flex';
      } else { bn.style.display = 'none'; bn.innerHTML = ''; }
    }
    /* سطرهای وضعیت سیستم */
    /* fix-13e: وضعیت سیستم فقط وضعیت اتصال — سهمیه‌ها در بخش «سهمیه‌های کلادفلر»، آمار نودها در کارت نود (ابزارها) */
    var d1w = $('si-d1wrap'), d1st = $('si-d1st');
    if (d1w && d1st) {
      var dj = j.d1;
      d1w.style.display = '';
      if (dj && dj.ok) { d1st.innerHTML = '<span class="stt ok">🟢 متصل</span>'; _d1retry13 = 0; }
      else if (_d1retry13 > 0 && _d1retry13 < 3) d1st.innerHTML = '<span class="stt exp">⏳ در حال بررسی…</span>';
      else d1st.innerHTML = '<span class="stt bad">🔴 قطع — مترینگ روی KV</span>';
    }
    var hr = $('hero-req');
    if (hr) hr.innerHTML = ic('gauge') + faN((j.requests && j.requests.used) || 0) + ' درخواست امروز';
    var ab = $('ab-req'); if (ab) ab.textContent = faN((j.requests && j.requests.used) || 0);
    /* روند ۷ روز اخیر */
    var hb = $('q-hist');
    if (hb) {
      var h = (j.history || []).slice(-7);
      var mx = 1;
      h.forEach(function (d) { mx = Math.max(mx, d.req || 0); });
      while (h.length < 7) h.unshift(null);
      hb.innerHTML = h.map(function (d, i) {
        if (!d) return '<div class="hb"><i style="height:3px;opacity:.22"></i><span>—</span></div>';
        var pct = d.req ? Math.max(8, Math.round((d.req || 0) / mx * 100)) : 3;
        var today = i === h.length - 1;
        var lbl = today ? 'امروز' : String(d.d || '').slice(5).replace('-', '/');
        return '<div class="hb' + (today ? ' today' : '') + '" title="' + faN(d.req || 0) + ' درخواست"><i style="height:' + pct + '%"></i><span>' + lbl + '</span></div>';
      }).join('');
    }
    var kv = j.kv || {};
    var qs = $('q-scan');
    if (qs) qs.innerHTML = kv.scanAt ? ('آخرین اسکن حجم KV: <b>' + fmtDate(kv.scanAt) + '</b>') : 'اسکن حجم KV در اولین بازدید انجام می‌شود';
    /* شمارش معکوس بازنشانی (۰۰:۰۰ UTC) */
    _qEnd = Date.now() + (j.resetInMs || 0);
    if (_qTimer) { clearInterval(_qTimer); _qTimer = null; }
    function tickQ() {
      var ms = Math.max(0, _qEnd - Date.now());
      var s = Math.floor(ms / 1000), h2 = Math.floor(s / 3600), m2 = Math.floor((s % 3600) / 60), s2 = s % 60;
      function pp(n) { return (n < 10 ? '0' : '') + n; }
      var txt = pp(h2) + ':' + pp(m2) + ':' + pp(s2);
      var a = $('q-reset-in'), b = $('si-reset'), c2 = document.querySelector('#q-banner .qb-cd');
      if (a) a.textContent = txt;
      if (b) b.textContent = txt;
      if (c2) c2.textContent = txt;
    }
    tickQ();
    _qTimer = setInterval(tickQ, 1000);
  }
  function loadCachedStats() {
    try {
      var c = JSON.parse(localStorage.getItem('god-stats') || 'null');
      var today = new Date().toISOString().slice(0, 10);
      if (c && c.j && c.j.date === today && Date.now() - c.at < 600000) renderQuota(c.j);
    } catch (e) {}
  }
  function loadStats() {
    api('GET', '/api/stats', null, function (j, s) {
      if (s !== 200 || !j || !j.requests) return;
      try { localStorage.setItem('god-stats', JSON.stringify({ at: Date.now(), j: j })); } catch (e) {}
      renderQuota(j);
    });
  }
  setInterval(function () { if (S.session) loadStats(); }, 120000);

  /* ---------- شمارنده متحرک ---------- */
  function animNum(el, to) {
    if (!el) return;
    var from = +(el.getAttribute('data-v') || 0);
    el.setAttribute('data-v', to);
    if (from === to) { el.textContent = faN(to); return; }
    var t0 = performance.now();
    function step(t) {
      var k = Math.min(1, (t - t0) / 620);
      k = 1 - Math.pow(1 - k, 3);
      el.textContent = faN(Math.round(from + (to - from) * k));
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- ناوبری ---------- */
  var TITLES = { dash: 'داشبورد', users: 'کاربران', add: 'ساخت کاربر', warp: 'وارپ', tools: 'ابزارها', nodes: 'نودها', settings: 'تنظیمات' };
  function go(sec) {
    document.querySelectorAll('.nav button').forEach(function (b) { b.classList.toggle('act', b.getAttribute('data-sec') === (sec === 'add' ? 'users' : sec)); });
    document.querySelectorAll('section.sec').forEach(function (s) { s.classList.remove('act'); });
    $('sec-' + sec).classList.add('act');
    $('page-title').textContent = TITLES[sec] || '';
    if (sec === 'settings') fillSettings();
    if (sec === 'warp') wpOpen();
    if (sec === 'dash') { if (S.session) { loadStats(); loadUsers(); } }
    if (sec === 'users' && S.session) loadUsers();
  }
  document.querySelectorAll('.nav button').forEach(function (b) { b.onclick = function () { go(b.getAttribute('data-sec')); if (b.getAttribute('data-sec') === 'tools') loadBot(); }; });

  /* ---------- ورود و نشست کاربری ---------- */
  function boot() {
    api('GET', '/api/session', null, function (j) {
      /* fix-13k: اول وارد اپ شو؛ خطای رندر هیچ‌وقت نباید کاربر را در لاگین قفل کند */
      if (j && j.authed) { S.session = j; show('view-app'); try { renderApp(j); } catch (e13k) {} loadCachedUsers(); loadUsers(); loadBot(); }
      else { show('view-login'); }
    });
  }
  $('btn-login').onclick = function () {
    $('login-err').textContent = '';
    var btn = this;
    if (btn.disabled) return;
    btn.disabled = true;
    var orig = btn.innerHTML;
    btn.innerHTML = ic('refresh').replace('class="icn"', 'class="icn spin"') + 'در حال ورود…';
    /* fix-13j: نام کاربری فرم هم ارسال شود — wrapper سرور آن را چک می‌کند */
    api('POST', '/api/login', { user: (($('login-user') || {}).value || '').trim(), pass: $('login-pass').value }, function (j, s) {
      btn.disabled = false; btn.innerHTML = orig;
      if (s === 200) { $('login-pass').value = ''; boot(); } else {
        $('login-err').textContent = j.error || 'رمز اشتباه است';
        var lc = $('login-card');
        lc.classList.remove('shake'); void lc.offsetWidth; lc.classList.add('shake');
      }
    });
  };
  $('btn-logout').onclick = function () { api('POST', '/api/logout', null, function () { location.reload(); }); };
  $('login-pass').addEventListener('keydown', function (e) { if (e.key === 'Enter') $('btn-login').click(); });

  /* ---------- نمایش/مخفی کردن رمز ---------- */
  function bindEye(btnId, inpId) {
    var b = $(btnId); if (!b) return;
    b.onclick = function () {
      var i = $(inpId), on = i.type === 'password';
      i.type = on ? 'text' : 'password';
      b.innerHTML = ic(on ? 'eyeoff' : 'eye');
      b.title = on ? 'مخفی کردن رمز' : 'نمایش رمز';
    };
  }
  bindEye('login-eye', 'login-pass');
  bindEye('set-eye', 'set-newpass');

  /* ---------- کشور/شهر دیتاسنتر‌های کلادفلر (نمایش فارسی) ---------- */
  var COLO_FA = {
    HKG: 'هنگ‌کنگ — چین', NRT: 'توکیو — ژاپن', KIX: 'اوساکا — ژاپن', SIN: 'سنگاپور', ICN: 'سئول — کره جنوبی',
    FRA: 'فرانکفورت — آلمان', AMS: 'آمستردام — هلند', LHR: 'لندن — انگلیس', CDG: 'پاریس — فرانسه',
    MXP: 'میلان — ایتالیا', MRS: 'مارسی — فرانسه', VIE: 'وین — اتریش', ZRH: 'زوریخ — سوئیس', MAD: 'مادرید — اسپانیا',
    WAW: 'ورشو — لهستان', BUC: 'بخارست — رومانی', OTP: 'بخارست — رومانی', ARN: 'استکهلم — سوئد', CPH: 'کپنهاگ — دانمارک',
    IST: 'استانبول — ترکیه', DXB: 'دبی — امارات', DOH: 'دوحه — قطر', BAH: 'بحرین', RUH: 'ریاض — عربستان',
    BOM: 'بمبئی — هند', DEL: 'دهلی — هند', MAA: 'چنای — هند', CGP: 'چیتاگونگ — بنگلادش',
    KHI: 'کراچی — پاکستان', ISB: 'اسلام‌آباد — پاکستان', LHE: 'لاهور — پاکستان',
    IAD: 'واشنگتن — آمریکا', MIA: 'میامی — آمریکا', LAX: 'لس‌آنجلس — آمریکا', ORD: 'شیکاگو — آمریکا', ATL: 'آتلانتا — آمریکا',
    YYZ: 'تورنتو — کانادا', GRU: 'سائوپائولو — برزیل', JNB: 'ژوهانسبورگ — آفریقای جنوبی', SYD: 'سیدنی — استرالیا'
  };
  function coloFa(code) { return COLO_FA[String(code || '').toUpperCase()] || ''; }

  function renderApp(j) {
    $('kvchip').innerHTML = '<span class="dot"></span>' + (j.kvBound ? 'KV متصل' : 'KV غیرفعال');
    $('kvchip').className = 'chip ' + (j.kvBound ? 'on' : 'off');
    $('no-kv').classList.toggle('hide', !!j.kvBound);
    var tg = (j.settings && j.settings.telegram) || j.telegram || '#';
    /* fix-13k: نوشتن با گارد — عنصرهای تلگرام نباید رندر اپ را بترکانند */
    var _t13 = $('dash-telegram'); if (_t13) { _t13.textContent = tg; _t13.href = tg; }
    var _t14 = $('side-telegram'); if (_t14) _t14.href = tg;
    var _t15 = $('ro-telegram'); if (_t15) { _t15.href = tg; _t15.textContent = tg; }
    /* دیتاسنتر کلادفلر + پینگ زنده */
    var colo = j.colo || '—';
    var coloTxt = colo !== '—' ? (colo + (coloFa(colo) ? ' — ' + coloFa(colo) : '')) : '—';
    var hc = $('hero-colo'); if (hc) { var hsp = hc.querySelector('span[dir=ltr]'); if (hsp) hsp.textContent = coloTxt; }
    var ab = $('ab-colo'); if (ab) ab.textContent = coloTxt;
    var ae = $('ab-entries'); if (ae) ae.textContent = j.entryIps ? faN(j.entryIps) + ' مسیر مستقیم IP در اشتراک' : '—';
    /* جزئیات وضعیت سیستم */
    var sv = $('si-ver'); if (sv) sv.textContent = j.version || '';
    var sa = $('si-addrs');
    if (sa) sa.textContent = faN(((j.settings && j.settings.addresses) || []).length) + ' آیتم';
    pingPanel();
    loadCachedStats();
    loadStats();
  }

  /* ---------- شبکه پورت‌ها (فرم‌ها) ---------- */
  function portsGrid(cid, selected, allId) {
    var box = $(cid); box.innerHTML = '';
    var all = [];
    (S.tlsPorts || []).forEach(function (p) { all.push({ p: p, tls: true }); });
    (S.plainPorts || []).forEach(function (p) { all.push({ p: p, tls: false }); });
    all.forEach(function (x) {
      var l = document.createElement('label'); l.className = 'popt';
      var c = document.createElement('input'); c.type = 'checkbox'; c.value = x.p;
      c.checked = !!(selected && selected.length && selected.indexOf(x.p) > -1);
      l.appendChild(c);
      var s = document.createElement('span'); s.textContent = x.p;
      l.appendChild(s);
      var b = document.createElement('span'); b.style.cssText = 'font-size:9.5px;color:' + (x.tls ? '#7ee2b8' : '#fcd34d') + ';font-weight:700';
      b.textContent = x.tls ? 'TLS' : 'P';
      l.appendChild(b);
      box.appendChild(l);
    });
    var sync = function () {
      var any = Array.prototype.some.call(box.querySelectorAll('input'), function (i) { return i.checked; });
      if (allId) $(allId).checked = !any;
    };
    box.addEventListener('change', sync);
    sync();
  }
  function portsFrom(cid, allId) {
    if ($(allId).checked) return [];
    var out = [];
    $(cid).querySelectorAll('input').forEach(function (i) { if (i.checked) out.push(+i.value); });
    return out;
  }

  /* ---------- بارگذاری کاربران (کش محلی برای سرعت + به‌روزرسانی پس‌زمینه) ---------- */
  function cacheUsers(j) {
    try { localStorage.setItem('god-users', JSON.stringify({ at: Date.now(), j: { users: j.users, tlsPorts: j.tlsPorts, plainPorts: j.plainPorts, totals: j.totals, operators: j.operators, fingerprints: j.fingerprints, host: j.host } })); } catch (e) {}
  }
  function applyUsers(j) {
    S.users = j.users || [];
    S.tlsPorts = j.tlsPorts || [];
    S.plainPorts = j.plainPorts || [];
    S.ops = j.operators || {};
    S.fps = j.fingerprints || {};
    if (j.host) S.host = j.host;
    fillFpSelects();
    var _np13 = $('nu-ports');
    if (_np13 && !_np13.children.length && (S.tlsPorts || []).length) portsGrid('nu-ports', [], 'nu-allports');
    renderStats(j.totals || {});
    renderUsers();
  }
  function loadCachedUsers() {
    try {
      var c = JSON.parse(localStorage.getItem('god-users') || 'null');
      if (!c || !c.j || !c.j.users || Date.now() - c.at > 3600000) return;
      applyUsers(c.j);
    } catch (e) {}
  }
  function loadUsers() {
    api('GET', '/api/users', null, function (j, s) {
      if (s !== 200) return;
      cacheUsers(j);
      applyUsers(j);
    });
  }
  /* ---------- اثر انگشت TLS و اپراتور: پرکردن انتخابگرها ---------- */
  function faFp(id) { return (S.fps[id] || PK_FPS[id] || {}).fa || id || 'chrome'; }
  function faOp(id) { return (S.ops[id] || PK_OPS[id] || {}).fa || ''; }
  function fillFpSelects() {
    ['nu-fp', 'ed-fp'].forEach(function (id) {
      var el = $(id); if (!el) return;
      var cur = el.value || 'chrome';
      var def = pkDef('fp');
      var ok = false;
      def.items.forEach(function (it) { if (it.v === cur) ok = true; });
      pkFill(el, 'fp', ok ? cur : 'chrome');
    });
    ['nu-op', 'ed-op'].forEach(function (id) {
      var el = $(id); if (!el) return;
      pkFill(el, 'op', el.value || '');
    });
  }
  /* ---------- کاربران تازه ---------- */
  function renderRecent() {
    var box = $('dash-recent'); if (!box) return;
    var arr = S.users.slice().sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); }).slice(0, 4);
    if (!arr.length) { box.innerHTML = '<div class="mut" style="padding:6px 0">هنوز کاربری ساخته نشده است — از بخش «ساخت کاربر» شروع کنید</div>'; return; }
    box.innerHTML = arr.map(function (u) {
      var stt = statusOf(u);
      var opFa = (S.ops[u.operator] || {}).fa || '';
      return '<div class="rct"><span class="uav">' + esc((u.name[0] || '?').toUpperCase()) + '</span><span class="rn">' + esc(u.name) + '</span>' + (opFa ? '<span class="badge op">' + ic('sim') + esc(opFa) + '</span>' : '') + '<span class="rv"><span class="stt ' + stt[0] + '">' + stt[1] + '</span>' + fmtB(u.total) + '</span></div>';
    }).join('');
  }
  function renderStats(t) {
    animNum($('st-users'), t.count || 0);
    animNum($('st-active'), t.active || 0);
    $('st-up').textContent = fmtB(t.up);
    $('st-down').textContent = fmtB(t.down);
    var tot = (t.up || 0) + (t.down || 0);
    $('st-total').textContent = fmtB(tot);
    $('st-quota').textContent = t.quotaSum ? fmtB(t.quotaSum) : '∞';
    $('st-off-sub').textContent = 'غیرفعال: ' + faN(t.disabled || 0) + ' — منقضی: ' + faN(t.expired || 0);
    $('st-usage-sub').textContent = t.quotaSum ? ('مصرف از سهمیه: ' + faN(Math.min(100, Math.round(tot * 100 / t.quotaSum))) + '٪') : 'آپلود + دانلود';
    $('st-quota-sub').textContent = 'مصرف‌شده کل: ' + fmtB(tot);
    var c = $('nav-users-count'); c.textContent = faN(t.count || 0); c.classList.remove('hide');
    var hu = $('hero-users');
    if (hu) hu.innerHTML = ic('users') + faN(t.count || 0) + ' کاربر — ' + faN(t.active || 0) + ' فعال';
    renderTop();
    renderSys(t);
    renderRecent();
  }
  function renderTop() {
    var box = $('dash-top');
    var arr = S.users.slice().sort(function (a, b) { return (b.total || 0) - (a.total || 0); }).slice(0, 5);
    if (!arr.length) { box.innerHTML = '<div class="mut" style="padding:6px 0">هنوز داده‌ای ثبت نشده است</div>'; return; }
    var mx = Math.max.apply(null, arr.map(function (u) { return u.total || 0; })) || 1;
    box.innerHTML = arr.map(function (u, i) {
      var w = Math.max(3, Math.round((u.total || 0) / mx * 100));
      return '<div class="tu"><div class="tu-h"><span class="tu-n"><span class="rk">' + faN(i + 1) + '</span>' + esc(u.name) + '</span><span class="tu-v">' + fmtB(u.total) + (u.quota ? ' <span class="mut">/ ' + faN(u.pct) + '٪</span>' : '') + '</span></div><div class="pb"><i class="' + barCls(u) + '" style="width:' + w + '%"></i></div></div>';
    }).join('');
  }
  function renderSys(t) {
    var kv = $('si-kv');
    if (kv) kv.innerHTML = (S.session && S.session.kvBound) ? '<span class="stt on">متصل</span>' : '<span class="stt off">غیرفعال</span>';
    var ho = (S.session && S.session.host) || '';
    var pi = ho.indexOf('://'); if (pi > -1) ho = ho.slice(pi + 3);
    var h = ho || location.host;
    var sh = $('si-host');
    if (sh) { sh.textContent = h; sh.onclick = function () { copy(h, 'دامنه کپی شد'); }; }
    var hh = $('hero-host');
    if (hh) { var sp = hh.querySelector('span[dir=ltr]'); if (sp) sp.textContent = h; }
    var pr = $('si-proxy');
    if (pr) {
      var n = ((S.session && S.session.settings && S.session.settings.${_k(39)}) || []).length;
      pr.textContent = faN(n) + ' آیتم';
    }
  }
  function statusOf(u) {
    if (u.enabled === false) return ['off', 'غیرفعال'];
    if (u.expiry && Date.now() >= u.expiry) return ['exp', 'منقضی'];
    if (u.quota > 0 && u.total >= u.quota) return ['exp', 'اتمام حجم'];
    return ['on', 'فعال'];
  }
  function barCls(u) {
    if (!u.quota) return 'inf';
    if (u.pct >= 100) return 'bad';
    if (u.pct >= 80) return 'warn';
    return '';
  }
  function renderUsers() {
    var tb = $('users-body'); tb.innerHTML = '';
    var f = S.filter.toLowerCase();
    S.users.filter(function (u) { return !f || (u.name + ' ' + (u.note || '') + ' ' + u.uuid).toLowerCase().indexOf(f) > -1; })
      .forEach(function (u) {
        var tr = document.createElement('tr');
        var stt = statusOf(u);
        var opFa = (S.ops[u.operator] || {}).fa || '';
        var fpFa = faFp(u.fp || 'chrome');
        var maxC = u.maxConn || 10;
        var conn = u.conns || 0;
        var portHtml = (u.ports && u.ports.length)
          ? u.ports.map(function (p) { var tls = S.tlsPorts.indexOf(p) > -1; return '<span class="badge ' + (tls ? 'tls' : 'p') + '">' + p + '</span>'; }).join('')
          : '<span class="mut">همه پورت‌ها</span>';
        tr.innerHTML =
          '<td><div style="display:flex;align-items:center;gap:9px"><span class="uav">' + esc((u.name[0] || '?').toUpperCase()) + '</span><div style="min-width:0"><div class="uname">' + esc(u.name) + '</div><div class="uuuid" title="کلیک=کپی UUID" data-act="cpuuid">' + esc(u.uuid) + '</div>' + (opFa ? '<span class="badge op">' + ic('sim') + esc(opFa) + '</span>' : '') + '<span class="badge fp" title="اثر انگشت TLS">' + ic('fp') + esc(fpFa) + '</span>' + (u.note ? '<div class="mut" style="font-size:11px">' + esc(u.note) + '</div>' : '') + '</div></div></td>' +
          '<td><span class="stt ' + stt[0] + '">' + stt[1] + '</span></td>' +
          '<td><span class="conns' + (conn > 0 ? ' on' : '') + '" title="افراد آنلاین (IP یکتا) — سقف: ' + faN(maxC) + ' نفر"><i></i>' + faN(conn) + ' / ' + faN(maxC) + '</span></td>' +
          '<td><div style="display:flex;align-items:center;gap:9px"><div class="pb" style="flex:1"><i class="' + barCls(u) + '" style="width:' + (u.quota ? u.pct : 100) + '%"></i></div><span style="font-size:11.5px;white-space:nowrap">' + fmtB(u.total) + (u.quota ? ' / ' + fmtB(u.quota) : ' / ∞') + '</span></div></td>' +
          '<td><div style="font-size:11.5px">' + (u.holdMs ? '⏳ اولین اتصال' : (u.expiry ? fmtDate(u.expiry) : '∞')) + '</div><div class="mut" style="font-size:10.5px">' + (u.holdMs ? 'تاریخ انقضا از اولین اتصال شروع می‌شود' : fmtLeft(u.expiry)) + '</div></td>' +
          '<td>' + (u.speed ? u.speed + ' Mb/s' : '∞') + '</td>' +
          '<td>' + portHtml + '</td>' +
          '<td><div class="row-acts">' +
            '<button class="btn icon" data-act="links" title="لینک‌ها و QR">' + ic('qr') + '</button>' +
            '<button class="btn ghost icon" data-act="edit" title="ویرایش">' + ic('edit') + '</button>' +
            '<button class="btn ghost icon" data-act="toggle" title="' + (u.enabled ? 'غیرفعال‌سازی' : 'فعال‌سازی') + '">' + ic(u.enabled ? 'pause' : 'play') + '</button>' +
            '<button class="btn ghost icon" data-act="reset" title="صفر کردن ترافیک">' + ic('reset') + '</button>' +
            '<button class="btn danger icon" data-act="del" title="حذف">' + ic('trash') + '</button>' +
          '</div></td>';
        tr.querySelectorAll('[data-act]').forEach(function (el) {
          var act = el.getAttribute('data-act');
          if (act === 'cpuuid') { el.style.cursor = 'pointer'; el.onclick = function () { copy(u.uuid, 'UUID کپی شد'); }; return; }
          el.onclick = function () { rowAction(act, u); };
        });
        tb.appendChild(tr);
      });
    if (!S.users.length) tb.innerHTML = '<tr><td colspan="8" style="text-align:center;color:var(--mut2);padding:26px">هنوز کاربری ساخته نشده — از بخش «ساخت کاربر» شروع کنید</td></tr>';
  }
  function rowAction(act, u) {
    if (act === 'links') openLinks(u.name);
    else if (act === 'edit') openEdit(u);
    else if (act === 'toggle') actUser(u.name, 'toggle', 'وضعیت تغییر کرد');
    else if (act === 'reset') showConfirm('ترافیک کاربر «' + u.name + '» صفر شود؟', function () { actUser(u.name, 'reset', 'ترافیک صفر شد'); });
    else if (act === 'del') showConfirm('کاربر «' + u.name + '» برای همیشه حذف شود؟', function () {
      api('DELETE', '/api/users/' + u.name, null, function (j, s) { if (s === 200) { toast('کاربر حذف شد'); loadUsers(); } else toast(j.error || 'خطا'); });
    });
  }
  function actUser(name, action, msg) {
    api('POST', '/api/users/' + name, { action: action }, function (j, s) { if (s === 200) { toast(msg || 'انجام شد'); loadUsers(); } else toast(j.error || 'خطا'); });
  }
  $('user-search').addEventListener('input', function () { S.filter = this.value; renderUsers(); });
  $('u-refresh').onclick = loadUsers;
  $('u-add').onclick = function () { go('add'); };

  /* ---------- ساخت کاربر (پیش‌نمایش زنده + حالت لودینگ + ریست فرم) ---------- */
  function updateNuPreview() {
    var g = $('nu-preview-grid'); if (!g) return;
    var name = $('nu-name').value.trim();
    var op = $('nu-op') ? $('nu-op').value : '';
    var fp = $('nu-fp') ? $('nu-fp').value : 'chrome';
    var unitTxt = $('nu-unit') ? (pkLabel($('nu-unit')) || 'گیگابایت') : 'گیگابایت';
    var quota = $('nu-unlimited').checked ? '∞ نامحدود' : (($('nu-quota').value || '۰') + ' ' + unitTxt);
    var exp;
    if ($('nu-noexpiry').checked) exp = '∞ بدون انقضا';
    else {
      var d = +$('nu-days').value || 0, h = +$('nu-hours').value || 0, m = +$('nu-mins').value || 0;
      var parts = [];
      if (d) parts.push(faN(d) + ' روز');
      if (h) parts.push(faN(h) + ' ساعت');
      if (m && !d) parts.push(faN(m) + ' دقیقه');
      exp = parts.length ? parts.join(' و ') : '—';
    }
    var ports = $('nu-allports').checked ? 'همه پورت‌ها' : faN(portsFrom('nu-ports', 'nu-allports').length) + ' پورت';
    var speed = $('nu-nospeed').checked ? '∞' : (faN(+$('nu-speed').value || 0) + ' Mb/s');
    var maxC = Math.max(1, Math.min(50, +$('nu-maxconn').value || 10));
    var items = [['نام', name ? esc(name) : '—'], ['اپراتور', op ? esc(faOp(op)) : 'پیش‌فرض'], ['اثر انگشت', esc(faFp(fp))], ['حجم', esc(quota)], ['اعتبار', esc(exp)], ['پورت‌ها', esc(ports)], ['سرعت', esc(speed)], ['تعداد افراد', faN(maxC) + ' نفر']];
    g.innerHTML = items.map(function (it) { return '<span class="nvp"><span class="n1">' + it[0] + '</span><span class="n2">' + it[1] + '</span></span>'; }).join('');
  }
  ['nu-name', 'nu-note', 'nu-quota', 'nu-days', 'nu-hours', 'nu-mins', 'nu-speed', 'nu-maxconn'].forEach(function (id) {
    var el = $(id); if (el) el.addEventListener('input', updateNuPreview);
  });
  ['nu-unlimited', 'nu-noexpiry', 'nu-nospeed', 'nu-allports', 'nu-hold'].forEach(function (id) {
    var el = $(id); if (el) el.addEventListener('change', updateNuPreview);
  });
  var nuPortsBox = $('nu-ports');
  if (nuPortsBox) nuPortsBox.addEventListener('change', updateNuPreview);
  /* ---------- راه‌اندازی انتخابگرهای سفارشی ---------- */
  pkInit($('nu-op'), 'op', 'پیش‌فرض — بدون اپراتور خاص', updateNuPreview);
  pkInit($('nu-fp'), 'fp', 'کروم (Chrome)', updateNuPreview);
  pkInit($('nu-unit'), 'unit', 'گیگابایت', updateNuPreview);
  pkInit($('ed-op'), 'op', 'پیش‌فرض — بدون اپراتور خاص', null);
  pkInit($('ed-fp'), 'fp', 'کروم (Chrome)', null);
  pkInit($('ed-unit'), 'unit', 'گیگابایت', null);
  pkFill($('nu-op'), 'op', '');
  pkFill($('nu-fp'), 'fp', 'chrome');
  pkFill($('nu-unit'), 'unit', '1073741824');
  pkFill($('ed-op'), 'op', '');
  pkFill($('ed-fp'), 'fp', 'chrome');
  pkFill($('ed-unit'), 'unit', '1073741824');
  updateNuPreview();
  $('nu-allports').addEventListener('change', function () { if (this.checked) $('nu-ports').querySelectorAll('input').forEach(function (i) { i.checked = false; }); });
  $('nu-nospeed').addEventListener('change', function () { $('nu-speed').disabled = this.checked; if (this.checked) $('nu-speed').value = ''; });
  $('nu-unlimited').addEventListener('change', function () { $('nu-quota').disabled = this.checked; if (this.checked) $('nu-quota').value = ''; });
  $('nu-noexpiry').addEventListener('change', function () {
    var off = this.checked;
    ['nu-days', 'nu-hours', 'nu-mins'].forEach(function (id) { var el = $(id); el.disabled = off; if (off) el.value = ''; });
  });
  $('nu-hold').addEventListener('change', function () {
    var hoff = !this.checked;
    ['nu-hold-days', 'nu-hold-hours', 'nu-hold-mins'].forEach(function (id) { var el = $(id); if (el) { el.disabled = hoff; if (hoff) el.value = ''; } });
  });
  function resetNuForm() {
    ['nu-name', 'nu-note', 'nu-quota', 'nu-days', 'nu-hours', 'nu-mins', 'nu-speed', 'nu-hold-days', 'nu-hold-hours', 'nu-hold-mins'].forEach(function (id) { var el = $(id); if (el) { el.value = ''; el.disabled = false; } });
    if ($('nu-maxconn')) $('nu-maxconn').value = 5;
    $('nu-unlimited').checked = false;
    $('nu-noexpiry').checked = false;
    $('nu-nospeed').checked = true; $('nu-speed').disabled = true;
    $('nu-allports').checked = true;
    if ($('nu-hold')) { $('nu-hold').checked = false; ['nu-hold-days', 'nu-hold-hours', 'nu-hold-mins'].forEach(function (id) { var el = $(id); if (el) { el.disabled = true; el.value = ''; } }); }
    $('nu-ports').querySelectorAll('input').forEach(function (i) { i.checked = false; });
    try { IPC_N.nu = 0; } catch (e) {}
    if ($('nu-op')) pkSet($('nu-op'), '');
    if ($('nu-fp')) pkSet($('nu-fp'), 'chrome');
    if ($('nu-unit')) pkSet($('nu-unit'), '1073741824');
    $('nu-err').textContent = '';
    updateNuPreview();
  }
  $('btn-nu-reset').onclick = resetNuForm;
  var nuBusy = false;
  $('btn-nu-create').onclick = function () {
    if (nuBusy) return;
    $('nu-err').textContent = '';
    var name = $('nu-name').value.trim();
    if (!/^[a-zA-Z0-9_-]{2,24}$/.test(name)) { $('nu-err').textContent = 'نام کاربری نامعتبر است (۲ تا ۲۴ کاراکتر لاتین)'; return; }
    var quota = $('nu-unlimited').checked ? 0 : Math.round((+$('nu-quota').value || 0) * (+$('nu-unit').value));
    if (!$('nu-unlimited').checked && quota <= 0) { $('nu-err').textContent = 'حجم را تعیین کنید یا «حجم نامحدود» را بزنید'; return; }
    var expiry = 0;
    if (!$('nu-noexpiry').checked && !$('nu-hold').checked) {
      var mins = (+$('nu-days').value || 0) * 1440 + (+$('nu-hours').value || 0) * 60 + (+$('nu-mins').value || 0);
      if (mins <= 0) { $('nu-err').textContent = 'مدت اعتبار را تعیین کنید یا «بدون انقضا» را بزنید'; return; }
      expiry = Date.now() + mins * 60000;
    }
    var speed = $('nu-nospeed').checked ? 0 : (+$('nu-speed').value || 0);
    var maxConn = Math.max(1, Math.min(50, +$('nu-maxconn').value || 10));
    var operator = $('nu-op') ? $('nu-op').value : '';
    var fpSel = $('nu-fp');
    var fp = fpSel ? fpSel.value : 'chrome';
    var holdMins = 0;
    if ($('nu-hold').checked) {
      holdMins = (+$('nu-hold-days').value || 0) * 1440 + (+$('nu-hold-hours').value || 0) * 60 + (+$('nu-hold-mins').value || 0);
      if (holdMins <= 0) { $('nu-err').textContent = 'مدت «شروع انقضا از اولین اتصال» را تعیین کنید یا تیک آن را بردارید'; return; }
    }
    var body = { name: name, quota: quota, expiry: holdMins > 0 ? 0 : expiry, speed: speed, maxConn: maxConn, ports: portsFrom('nu-ports', 'nu-allports'), note: $('nu-note').value.trim(), operator: operator, ipn: ipcGetN('nu'), fp: fp, hold: holdMins * 60000 };
    var btn = $('btn-nu-create');
    nuBusy = true;
    btn.disabled = true;
    btn.innerHTML = ic('refresh').replace('class="icn"', 'class="icn spin"') + '<span>در حال ساخت…</span>';
    api('POST', '/api/users', body, function (j, s) {
      nuBusy = false;
      btn.disabled = false;
      btn.innerHTML = ic('plus') + '<span>ساخت کاربر</span>';
      if (s === 200) {
        toast('کاربر «' + name + '» ساخته شد');
        resetNuForm();
        loadUsers();
        go('users');
        openLinks(name);
      } else $('nu-err').textContent = j.error || 'خطا در ساخت کاربر';
    });
  };

  /* ---------- ویرایش ---------- */
  function openEdit(u) {
    S.editName = u.name;
    $('ed-name').textContent = u.name;
    $('ed-name-inp').value = u.name;
    $('ed-err').textContent = '';
    $('ed-unlimited').checked = !u.quota;
    $('ed-quota').disabled = !u.quota;
    $('ed-quota').value = u.quota ? +(u.quota / 1073741824).toFixed(3) : '';
    pkSet($('ed-unit'), '1073741824');
    $('ed-noexpiry').checked = !u.expiry;
    if (u.expiry) {
      var ms = Math.max(0, u.expiry - Date.now());
      var m = Math.round(ms / 60000);
      $('ed-days').value = Math.floor(m / 1440);
      $('ed-hours').value = Math.floor((m % 1440) / 60);
      $('ed-mins').value = m % 60;
    } else { $('ed-days').value = ''; $('ed-hours').value = ''; $('ed-mins').value = ''; }
    $('ed-nospeed').checked = !u.speed;
    $('ed-speed').value = u.speed || '';
    $('ed-maxconn').value = u.maxConn || 10;
    $('ed-enabled').checked = u.enabled !== false;
    $('ed-note').value = u.note || '';
    try { IPC_N.ed = 0; } catch (e) {} if ($('ed-op')) pkSet($('ed-op'), u.operator || ''); ipcSetN('ed', u.ipn || 0);
    if ($('ed-fp')) pkSet($('ed-fp'), u.fp || 'chrome');
    portsGrid('ed-ports', u.ports, 'ed-allports');
    $('ed-frag').checked = !!u.frag;
    var holdMsLeft = u.holdMs || 0;
    $('ed-hold').checked = holdMsLeft > 0;
    $('ed-hold-days').disabled = $('ed-hold-hours').disabled = $('ed-hold-mins').disabled = !(holdMsLeft > 0);
    if (holdMsLeft > 0) {
      var hm2 = Math.round(holdMsLeft / 60000);
      $('ed-hold-days').value = Math.floor(hm2 / 1440);
      $('ed-hold-hours').value = Math.floor((hm2 % 1440) / 60);
      $('ed-hold-mins').value = hm2 % 60;
    } else { $('ed-hold-days').value = ''; $('ed-hold-hours').value = ''; $('ed-hold-mins').value = ''; }
    var eng2 = $('ed-node-grp'), ens2 = $('ed-node');
    if (eng2 && ens2) {
      ens2.innerHTML = '<option value="">پنل اصلی</option>';
      eng2.style.display = 'none';
      try {
        fetch('/_my/api/nodes', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action: 'list' }) }).then(function (r) { return r.json(); }).then(function (nr) {
          if (!nr || !nr.nodes || !nr.nodes.length) return;
          eng2.style.display = '';
          ens2.innerHTML = '<option value="">پنل اصلی</option>' + nr.nodes.map(function (n3) { return '<option value="' + esc(n3.id) + '"' + ((u.node || '') === n3.id ? ' selected' : '') + '>' + esc(n3.name) + '</option>'; }).join('');
        }).catch(function () {});
      } catch (e2) {}
    }
    $('ed-allports').checked = !(u.ports && u.ports.length);
    $('m-edit').classList.remove('hide');
  }
  $('ed-nospeed').addEventListener('change', function () { $('ed-speed').disabled = this.checked; if (this.checked) $('ed-speed').value = ''; });
  $('ed-unlimited').addEventListener('change', function () { $('ed-quota').disabled = this.checked; if (this.checked) $('ed-quota').value = ''; });
  $('ed-noexpiry').addEventListener('change', function () { var off = this.checked; ['ed-days', 'ed-hours', 'ed-mins'].forEach(function (id) { var el = $(id); el.disabled = off; if (off) el.value = ''; }); });
  $('ed-allports').addEventListener('change', function () { if (this.checked) $('ed-ports').querySelectorAll('input').forEach(function (i) { i.checked = false; }); });
  $('ed-hold').addEventListener('change', function () {
    var hoff = !this.checked;
    ['ed-hold-days', 'ed-hold-hours', 'ed-hold-mins'].forEach(function (id) { var el = $(id); if (el) { el.disabled = hoff; if (hoff) el.value = ''; } });
  });
  $('ed-close').onclick = function () { $('m-edit').classList.add('hide'); };
  $('btn-ed-save').onclick = function () {
    $('ed-err').textContent = '';
    var quota = $('ed-unlimited').checked ? 0 : Math.round((+$('ed-quota').value || 0) * (+$('ed-unit').value));
    var expiry = 0;
    if (!$('ed-noexpiry').checked) {
      var mins = (+$('ed-days').value || 0) * 1440 + (+$('ed-hours').value || 0) * 60 + (+$('ed-mins').value || 0);
      expiry = Date.now() + mins * 60000;
    }
    var body = {
      quota: quota, expiry: expiry,
      speed: $('ed-nospeed').checked ? 0 : (+$('ed-speed').value || 0),
      maxConn: Math.max(1, Math.min(50, +$('ed-maxconn').value || 10)),
      ports: $('ed-allports').checked ? [] : portsFrom('ed-ports', 'ed-allports'),
      enabled: $('ed-enabled').checked,
      note: $('ed-note').value.trim(),
      operator: $('ed-op') ? $('ed-op').value : undefined, ipn: ipcGetN('ed'),
      fp: $('ed-fp') ? $('ed-fp').value : 'chrome',
      hold: $('ed-hold').checked ? ((+$('ed-hold-days').value || 0) * 1440 + (+$('ed-hold-hours').value || 0) * 60 + (+$('ed-hold-mins').value || 0)) * 60000 : 0
    };
    if ($('ed-hold').checked) body.expiry = 0;
    api('PUT', '/api/users/' + S.editName, body, function (j, s) {
      if (s === 200) { toast('تغییرات ذخیره شد'); $('m-edit').classList.add('hide'); loadUsers(); }
      else $('ed-err').textContent = j.error || 'خطا';
    });
  };

  /* ---------- لینک‌ها و QR ---------- */
  function showQrIn(uri) {
    var q = $('ml-qr'); q.classList.remove('hide'); q.innerHTML = '';
    try {
      var qr = qrcode(0, 'M'); qr.addData(uri); qr.make();
      q.innerHTML = qr.createSvgTag(4, 2);
    } catch (e) { q.textContent = 'QR error'; }
  }
  function openLinks(name) {
    api('GET', '/api/userlinks?name=' + encodeURIComponent(name), null, function (j, s) {
      if (s !== 200) { toast(j.error || 'خطا'); return; }
      $('ml-title').textContent = j.name;
      $('ml-sub').textContent = j.subUrl;
      $('ml-uuid').textContent = j.uuid || '';
      $('ml-web').href = j.webUrl;
      $('cp-uuid').onclick = function () { copy(j.uuid, 'UUID کپی شد'); };
      $('ml-subqr').onclick = function () { showQrIn(j.subUrl); };
      var list = $('ml-list'); list.innerHTML = '';
      if (j.botUrl) {
        var db = document.createElement('div'); db.className = 'linkbox';
        var cb = document.createElement('code'); cb.textContent = j.botUrl;
        var bb = document.createElement('span'); bb.className = 'cp'; bb.innerHTML = ic('copy') + 'کپی';
        bb.onclick = function () { copy(j.botUrl, 'لینک بات کاربر کپی شد'); };
        db.appendChild(cb); db.appendChild(bb);
        list.appendChild(db);
      }
      $('ml-qr').classList.add('hide');
      j.links.forEach(function (l) {
        var d = document.createElement('div'); d.className = 'linkbox';
        var c = document.createElement('code'); c.textContent = l.uri;
        var b1 = document.createElement('span'); b1.className = 'cp'; b1.innerHTML = ic('qr') + 'QR';
        b1.onclick = function () { showQrIn(l.uri); };
        var b2 = document.createElement('span'); b2.className = 'cp'; b2.innerHTML = ic('copy') + 'کپی';
        b2.onclick = function () { copy(l.uri, 'لینک کپی شد'); };
        d.appendChild(c); d.appendChild(b1); d.appendChild(b2);
        list.appendChild(d);
      });
      $('cp-sub').onclick = function () { copy(j.subUrl, 'لینک اشتراک کپی شد'); };
      $('ml-copyall').onclick = function () { copy(j.links.map(function (x) { return x.uri; }).join('\\n'), 'همه لینک‌ها کپی شد'); };
      $('m-links').classList.remove('hide');
    });
  }
  $('ml-close').onclick = function () { $('m-links').classList.add('hide'); };

  /* ---------- تنظیمات پنل (پورت‌ها، ${_k(244)}‌ها و آی‌پی‌ها) ---------- */
  function fillBadges(cid, arr, tls) {
    var b = $(cid); if (!b) return;
    b.innerHTML = '';
    (arr || []).forEach(function (p) {
      var s = document.createElement('span');
      s.className = 'badge ' + (tls ? 'tls' : 'p');
      s.textContent = p;
      b.appendChild(s);
    });
    if (!(arr || []).length) b.innerHTML = '<span class="mut">—</span>';
  }
  function listEditor(cid, inputId, addBtnId, saveBtnId, msgId, key) {
    var arr = [];
    var saveTimer = null;
    function render() {
      var b = $(cid); if (!b) return;
      b.innerHTML = '';
      if (!arr.length) { b.innerHTML = '<span class="mut">— خالی — از فرم پایین اضافه کنید —</span>'; return; }
      arr.forEach(function (x, i) {
        var s = document.createElement('span');
        s.className = 'roitem'; s.dir = 'ltr';
        /* فلگ کشور کنار هاست (وقتی geo سرور آمده باشد) */
        var gg = key === '${_k(39)}' ? (GEO[String(x).toLowerCase()] || null) : null;
        if (gg && gg.flag) { var fl = document.createElement('i'); fl.className = 'rpfl'; fl.title = gg.fa || gg.cc; fl.textContent = gg.flag; fl.style.fontStyle = 'normal'; fl.style.marginInlineEnd = '4px'; s.appendChild(fl); }
        var tx = document.createElement('span'); tx.textContent = x; s.appendChild(tx);
        var rm = document.createElement('span');
        rm.textContent = ' ×'; rm.style.cursor = 'pointer'; rm.style.fontWeight = '700'; rm.style.marginInlineStart = '6px'; rm.style.color = '#e5484d';
        rm.onclick = function () { arr.splice(i, 1); render(); scheduleSave(); };
        s.appendChild(rm);
        b.appendChild(s);
      });
    }
    function scheduleSave() {
      /* ذخیره خودکار: با حذف/افزودن، ۷۰۰ms بعد خودکار ذخیره می‌شود تا با خروج از پنل چیزی گم نشود */
      clearTimeout(saveTimer);
      saveTimer = setTimeout(function () { doSave(true); }, 700);
    }
    function applySaved(list) {
      if (S.session && S.session.settings) S.session.settings[key] = list;
      renderRepo();
    }
    function doSave(quiet) {
      $(saveBtnId).disabled = true;
      var body = {}; body[key] = arr;
      api('POST', '/api/settings', body, function (j, s) {
        $(saveBtnId).disabled = false;
        if (s === 200) {
          applySaved(j[key] || arr);
          $(msgId).textContent = quiet ? 'ذخیره خودکار ✓' : 'ذخیره شد ✓';
          if (!quiet) toast(key === '${_k(39)}' ? '${_k(244)}‌ها ذخیره شد' : 'آی‌پی‌ها ذخیره شد');
          setTimeout(function () { $(msgId).textContent = ''; }, 2500);
        } else {
          $(msgId).textContent = (j && j.error) || 'خطا در ذخیره';
          if (quiet) toast((j && j.error) || 'خطا در ذخیره خودکار');
        }
      });
    }
    $(addBtnId).onclick = function () {
      var v = ($(inputId).value || '').trim();
      if (!v) return;
      if (arr.indexOf(v) >= 0) { $(inputId).value = ''; return; }
      if (arr.length >= 30) { $(msgId).textContent = 'حداکثر ۳۰ مورد'; return; }
      arr.push(v); $(inputId).value = ''; render(); $(msgId).textContent = ''; scheduleSave();
    };
    $(inputId).onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); $(addBtnId).onclick(); } };
    $(saveBtnId).onclick = function () { clearTimeout(saveTimer); doSave(false); };
    return { set: function (a) { arr = (a || []).slice(); render(); }, get: function () { return arr.slice(); } };
  }
  var edProxy = listEditor('ed-${_k(39)}', 'add-${_k(160)}', 'btn-add-${_k(160)}', 'btn-save-${_k(39)}', 'savep-msg', '${_k(39)}');
  $('btn-test-${_k(39)}').onclick = function () {
    var btn = $('btn-test-${_k(39)}'), out = $('test-${_k(39)}');
    var list = (edProxy.get ? edProxy.get() : ((S.session && S.session.settings && S.session.settings.${_k(39)}) || []));
    if (!list.length) { out.textContent = 'لیست پروکسی خالی است'; return; }
    btn.disabled = true;
    out.textContent = 'در حال تست…';
    api('POST', '/api/proxytest', { addresses: list }, function (j, s2) {
      btn.disabled = false;
      if (s2 !== 200) { out.textContent = (j && j.error) || 'تست ناموفق بود'; return; }
      var res = (j && j.results) || {};
      out.textContent = list.map(function (ip) {
        var x = res[ip] || {};
        return (x.ok ? '🟢 ' : '🔴 ') + ip + (x.ok ? ' — ' + x.ms + 'ms' : ' — بدون پاسخ');
      }).join(String.fromCharCode(10));
    });
  };
  var edAddr = listEditor('ed-addresses', 'add-address', 'btn-add-address', 'btn-save-addresses', 'savea-msg', 'addresses');
  function fillSettings() {
    var st = (S.session && S.session.settings) || {};
    fillBadges('ro-tlsports', st.tlsPorts, true);
    fillBadges('ro-plainports', st.plainPorts, false);
    edProxy.set(st.${_k(39)});
    edAddr.set(st.addresses);
    renderRepo();
    var tg = st.telegram || (S.session && S.session.telegram) || '#';
    $('ro-telegram').href = tg;
    $('ro-telegram').textContent = tg;
    $('set-suburl').textContent = (S.session && S.session.host ? S.session.host : location.origin) + '/sub?token=' + (st.subToken || '');
    fetchGeo();
  }
  $('btn-set-pass').onclick = function () {
    $('set-err').textContent = '';
    var v = $('set-newpass').value;
    if (!v || v.length < 5) { $('set-err').textContent = 'رمز حداقل ۵ کاراکتر باشد'; return; }
    api('POST', '/api/settings', { pass: v }, function (j, s) {
      if (s === 200) { toast('رمز پنل تغییر کرد'); $('set-newpass').value = ''; }
      else $('set-err').textContent = j.error || 'خطا';
    });
  };
  $('btn-test').onclick = function () {
    $('test-result').textContent = '…';
    api('POST', '/api/proxytest', { ${_k(160)}: $('set-testip').value }, function (j) {
      $('test-result').textContent = j.ok ? 'وصل شد (' + j.ms + ' میلی‌ثانیه)' : 'ناموفق: ' + (j.err || '');
    });
  };
  /* ---------- وارپ: کلادفلر WARP per-user ---------- */
  function warpManualPh(j) {
    $('warp-manual-ph').textContent = j.hasManual ? 'کلید دستی ذخیره شده ✓ — برای تغییر، متن جدید را جایگزین و ذخیره کنید' : 'هنوز کلید دستی ذخیره نشده — محتوای کامل wg.conf را بچسبانید';
  }
  function warpLoad() {
    api('GET', '/api/warp', null, function (j) {
      if (!j || !j.ok) return;
      $('warp-enabled').checked = !!j.warpEnabled;
      $('warp-mode').value = j.warpMode || 'auto';
      $('warp-pro').checked = !!j.warpPro;
      $('warp-eps-ta').value = (j.warpEndpoints && j.warpEndpoints.length ? j.warpEndpoints : ['engage.cloudflareclient.com:2408']).join('\\n');
      $('warp-manual').value = '';
      warpManualPh(j);
      $('warp-manual-w').style.display = (j.warpMode === 'manual') ? '' : 'none';
      var sel = $('warp-user-sel');
      var _wpv = sel.value;
      sel.innerHTML = '';
      var accs = j.accounts || [];
      WP.accs = accs; WP.j = j; WP.at = Date.now();
      accs.forEach(function (a) {
        var o = document.createElement('option');
        o.value = a.uuid;
        o.textContent = a.name + (a.has ? (a.manual ? ' — دستی' : ' — اکانت دارد') : ' — بدون اکانت');
        sel.appendChild(o);
      });
      var _wpk = accs.filter(function (a) { return a.uuid === _wpv; })[0] || accs.filter(function (a) { return a.has; })[0];
      if (_wpk) sel.value = _wpk.uuid;
      var cnt = 0;
      accs.forEach(function (a) { if (a.has) cnt++; });
      setTimeout(wpRender, 0);
      $('warp-acc-count').textContent = faN(cnt) + ' کاربر با اکانت';
      var tb = $('warp-accounts');
      tb.innerHTML = '';
      if (!accs.length) {
        tb.innerHTML = '<tr><td class="mut">اول یک کاربر بسازید، بعد اکانت وارپ او را ایجاد کنید</td></tr>';
      }
      accs.forEach(function (a) {
        var tr = document.createElement('tr');
        tr.innerHTML = '<td style="padding:5px 8px">' + (a.name || '?') + '</td>' +
          '<td dir="ltr" style="padding:5px 8px">' + (a.has ? (a.manual ? 'manual key' : (a.deviceId ? a.deviceId.slice(0, 8) + '…' : '?')) : '—') + '</td>' +
          '<td dir="ltr" style="padding:5px 8px">' + (a.endpoint || 'engage:2408') + '</td>' +
          '<td style="padding:5px 8px">' + (a.has ? '✓ آماده' : 'بدون اکانت') + '</td>';
        tb.appendChild(tr);
      });
    });
  }
  $('warp-mode').onchange = function () {
    $('warp-manual-w').style.display = (this.value === 'manual') ? '' : 'none';
  };
  $('btn-warp-save').onclick = function () {
    $('warp-msg').textContent = 'در حال ذخیره…';
    api('POST', '/api/warp', { action: 'save-settings', warpEnabled: $('warp-enabled').checked, warpMode: $('warp-mode').value, warpPro: $('warp-pro').checked, warpEndpoints: $('warp-eps-ta').value.split('\\n').map(function (x) { return x.trim(); }).filter(Boolean), warpManualConf: $('warp-manual').value }, function (j, s) {
      $('warp-msg').textContent = s === 200 ? (j.msg || 'ذخیره شد') : (j.error || 'خطا');
      if (s === 200) { toast('تنظیمات وارپ ذخیره شد'); warpLoad(); }
    });
  };
  $('btn-warp-test').onclick = function () {
    $('warp-msg').textContent = 'در حال تست API…';
    api('POST', '/api/warp', { action: 'test' }, function (j, s) {
      $('warp-msg').textContent = s === 200 ? (j.msg + ' — ' + faN(j.ms || 0) + ' ms') : (j.error || 'خطا');
    });
  };
  $('btn-warp-new').onclick = function () {
    var u = $('warp-user-sel').value;
    if (!u) { $('warp-msg').textContent = 'اول کاربر را انتخاب کنید'; return; }
    $('warp-msg').textContent = 'در حال ثبت اکانت وارپ…';
    api('POST', '/api/warp', { action: 'new-account', user: u }, function (j, s) {
      $('warp-msg').textContent = s === 200 ? (j.msg || 'ساخته شد') : (j.error || 'خطا');
      if (s === 200) { toast('اکانت وارپ ساخته شد و به اشتراک کاربر اضافه شد'); warpLoad(); }
    });
  };
  $('btn-warp-revoke').onclick = function () {
    var u = $('warp-user-sel').value;
    if (!u) { $('warp-msg').textContent = 'اول کاربر را انتخاب کنید'; return; }
    if (!confirm('اکانت وارپ این کاربر از کلادفلر ابطال و از ساب حذف شود؟')) return;
    $('warp-msg').textContent = 'در حال ابطال…';
    api('POST', '/api/warp', { action: 'revoke', user: u }, function (j, s) {
      $('warp-msg').textContent = s === 200 ? (j.msg || 'ابطال شد') : (j.error || 'خطا');
      if (s === 200) warpLoad();
    });
  };
  /* ---------- وارپ فاز ۲: پیش‌ست اپراتورها + بیلدر زیپ + QR ---------- */
  var WOPS = {
    all: { fa: '🌐 همه', eps: ['engage.cloudflareclient.com:2408', '162.159.192.1:2408', '162.159.193.1:2408', '188.114.96.1:2408', '188.114.97.1:2408'] },
    mci: { fa: 'همراه اول', eps: ['162.159.192.1:2408', '162.159.193.1:2408', '188.114.96.1:2408', '162.159.192.1:500', '188.114.97.1:4500'] },
    irancell: { fa: 'ایرانسل', eps: ['188.114.96.1:2408', '188.114.97.1:2408', '188.114.96.1:500', '188.114.97.1:500', '162.159.193.1:1701'] },
    rightel: { fa: 'رایتل', eps: ['162.159.195.1:2408', '162.159.192.1:2408', '188.114.96.1:2408', '162.159.195.1:500'] },
    mkb: { fa: 'مخابرات', eps: ['162.159.192.1:2408', '162.159.193.1:2408', '188.114.96.1:2408', '188.114.97.1:2408'] }
  };
  (function () {
    var box = $('warp-ops');
    Object.keys(WOPS).forEach(function (k) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn ghost sm';
      b.style.fontSize = '11.5px';
      b.textContent = WOPS[k].fa;
      b.onclick = function () {
        $('warp-eps-ta').value = WOPS[k].eps.join('\\n');
        $('warp-msg').textContent = 'پیش‌ست «' + WOPS[k].fa + '» گذاشته شد — برای اعمال، ذخیره را بزنید';
      };
      box.appendChild(b);
    });
  })();
  /* ---------- تست اندپوینت وارپ با نت کاربر: اسکن دقیق (هندشیک واقعی) ---------- */
  var WS_NL = String.fromCharCode(10);
  /* ---- تست دقیق ---- */
  var WSA = { base: '', os: 'and', reports: [], cur: null, poll: 0, since: 0 };
  var WSA_OS = {
    and: { fa: 'اندروید (Termux)', hint: 'Termux را از F-Droid/GitHub نصب کنید؛ دستور را در آن بچسبانید.' },
    win: { fa: 'ویندوز (PowerShell)', hint: 'PowerShell را باز کنید (Win+X) و دستور را بچسبانید.' },
    lin: { fa: 'لینوکس / مک', hint: 'در ترمینال بچسبانید (python3 لازم است).' }
  };
  function wsaCmd() {
    var b = WSA.base;
    if (WSA.os === 'win') return "[Net.ServicePointManager]::SecurityProtocol='Tls12'; irm '" + b + ".ps1' | iex";
    if (WSA.os === 'and') return "command -v python3 >/dev/null || pkg install -y python; curl -sLo gws.py '" + b + ".py' && python3 gws.py";
    return "curl -sLo gws.py '" + b + ".py' && python3 gws.py";
  }
  function wsaTabs() {
    var box = $('ws-a-tabs');
    box.innerHTML = '';
    Object.keys(WSA_OS).forEach(function (k) {
      var bt = document.createElement('button');
      bt.type = 'button';
      bt.className = 'btn sm' + (k === WSA.os ? '' : ' ghost');
      bt.style.fontSize = '11.5px';
      bt.textContent = WSA_OS[k].fa;
      bt.onclick = function () { WSA.os = k; wsaTabs(); };
      box.appendChild(bt);
    });
    $('ws-a-code').textContent = wsaCmd();
    $('ws-a-hint').textContent = WSA_OS[WSA.os].hint;
  }
  $('ws-a-copy').onclick = function () { copy(wsaCmd(), 'دستور کپی شد'); };
  $('ws-a-make').onclick = function () {
    var uuid = $('warp-user-sel').value;
    if (!uuid) { $('ws-a-msg').textContent = 'اول یک کاربر با اکانت وارپ انتخاب کنید'; return; }
    $('ws-a-msg').textContent = 'در حال ساخت…';
    api('POST', '/_my/api/warpscan', { action: 'token', uuid: uuid }, function (j) {
      if (!j || !j.ok) { $('ws-a-msg').textContent = (j && j.error) || 'خطا'; return; }
      WSA.base = j.base;
      WSA.since = Date.now();
      $('ws-a-cmds').style.display = '';
      wsaTabs();
      $('ws-a-msg').textContent = 'دستور آماده است (۳ روز اعتبار) — منتظر نتیجه…';
      wsaPoll();
    });
  };
  function wsaPoll() {
    clearInterval(WSA.poll);
    var n = 0;
    WSA.poll = setInterval(function () {
      if (++n > 60) { clearInterval(WSA.poll); return; }
      if (document.hidden) return;
      wsaLoad(true, true);
    }, 10000);
  }
  function wsaLoad(silent, fromPoll) {
    if (!silent) $('ws-a-msg').textContent = 'در حال دریافت…';
    api('POST', '/_my/api/warpscan', { action: 'reports' }, function (j) {
      if (!j || !j.ok) { if (!silent) $('ws-a-msg').textContent = (j && j.error) || 'خطا'; return; }
      var rs = Array.isArray(j.reports) ? j.reports : [];
      var fresh = rs.length && (!WSA.reports.length || rs[0].at !== WSA.reports[0].at);
      WSA.reports = rs;
      if (fromPoll && fresh && rs[0].at > WSA.since) {
        clearInterval(WSA.poll);
        toast('نتیجهٔ اسکن رسید ✓');
        $('ws-a-msg').textContent = 'نتیجهٔ جدید رسید ✓';
      } else if (!silent) $('ws-a-msg').textContent = rs.length ? '' : 'هنوز گزارشی نیامده';
      if (fresh || !fromPoll) wsaShow(rs[0] || null);
    });
  }
  function wsaWhen(t) {
    try { return new Date(t).toLocaleString('fa-IR', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; }
  }
  function wsaAgo(t) {
    var m = Math.max(0, Math.round((Date.now() - (+t || 0)) / 60000));
    if (!t) return '';
    if (m < 1) return 'همین الان';
    if (m < 60) return faN(m) + ' دقیقه پیش';
    var h = Math.round(m / 60);
    if (h < 24) return faN(h) + ' ساعت پیش';
    var d = Math.round(h / 24);
    if (d < 31) return faN(d) + ' روز پیش';
    return wsaWhen(t);
  }
  var WSA_ISP = [['mobile communication company of iran', 'همراه اول'], ['irancell', 'ایرانسل'], ['mtn', 'ایرانسل'], ['rightel', 'رایتل'], ['telecommunication company of iran', 'مخابرات'], ['shatel', 'شاتل'], ['asiatech', 'آسیاتک'], ['mobinnet', 'مبین‌نت'], ['pars online', 'پارس‌آنلاین'], ['hiweb', 'های‌وب'], ['mci', 'همراه اول']];
  function wsaName(r) {
    var raw = String((r && (r.asn || r.isp)) || 'نامشخص');
    var lo = raw.toLowerCase();
    for (var i = 0; i < WSA_ISP.length; i++) if (lo.indexOf(WSA_ISP[i][0]) >= 0) return WSA_ISP[i][1];
    return raw.replace(/^AS[0-9]+ +/i, '');
  }
  function wsaAv(name) {
    var c = String(name || '?').replace(/^AS[0-9]+ */i, '').trim().charAt(0) || '?';
    var hue = 0;
    for (var i = 0; i < name.length; i++) hue = (hue * 31 + name.charCodeAt(i)) % 360;
    return '<span class="wp-av" style="background:hsl(' + hue + ',62%,46%)">' + esc(c.toUpperCase()) + '</span>';
  }
  function wsaPing(ms) {
    var c = ms < 150 ? 'ok' : (ms < 300 ? 'mid' : 'bad');
    return '<span class="wp-ping ' + c + '" dir="ltr">' + faN(ms) + '<small>ms</small></span>';
  }
  function wsaHist() {
    var box = $('ws-a-hist');
    if (!box) return;
    var rs = WSA.reports || [];
    if (!rs.length) { box.innerHTML = ''; return; }
    var h = '<div class="wp-sub">گزارش‌های قبلی</div>';
    rs.forEach(function (x, i) {
      var nm = wsaName(x);
      h += '<button type="button" class="wp-hrow' + (x === WSA.cur ? ' act' : '') + '" data-hi="' + i + '">' + wsaAv(nm) +
        '<b class="wp-hn">' + esc(nm) + '</b><span class="mut">' + esc(wsaAgo(x.at)) + '</span><span class="mut wp-hc">' + faN((x.results || []).length) + ' اندپوینت</span><span class="wp-chev">‹</span></button>';
    });
    box.innerHTML = h;
  }
  function wsaShow(r) {
    WSA.cur = r;
    var out = $('ws-a-out');
    if (!r) {
      out.innerHTML = '<div class="wp-empty">هنوز گزارشی نیامده — «ساخت دستور اسکن» را بزنید و دستور را روی گوشی/سیستمِ کاربر اجرا کنید.</div>';
      wsaHist();
      if (typeof wpStat === 'function') wpStat();
      return;
    }
    var res = Array.isArray(r.results) ? r.results : [];
    var nm = wsaName(r);
    var nw = 0, na = 0, good = 0;
    res.forEach(function (x) { if (x.mode === 'awg') na++; else nw++; if (x.loss < 50) good++; });
    var h = '<div class="wp-scard">';
    h += '<div class="wp-shd">' + wsaAv(nm) + '<b class="wp-sn">' + esc(nm) + '</b><span class="mut">' + esc(wsaAgo(r.at)) + '</span><span class="wp-sp"></span>' +
      (res.length ? '<span class="wp-pill ok">✓ ' + faN(good) + ' اندپوینت سالم</span>' : '<span class="wp-pill bad">بدون جواب</span>') + '</div>';
    var meta = [];
    if (r.cc) meta.push(esc(r.cc + (r.city ? ' / ' + r.city : '')));
    if (r.secs) meta.push(faN(r.secs) + ' ثانیه');
    if (r.probes) meta.push(faN(r.probes) + ' تست');
    if (r.os) meta.push('<span dir="ltr">' + esc(r.os) + '</span>');
    if (meta.length) h += '<div class="mut wp-meta">' + meta.join(' · ') + '</div>';
    if (!res.length) h += '<div class="wp-hint bad">هیچ اندپوینتی جواب نداد — فیلترشکن واقعاً خاموش بود؟ اگر بله، UDP وارپ روی این نت کاملاً بسته است.</div>';
    else if (!nw && na) h += '<div class="wp-hint">ⓘ فقط AWG جواب می‌دهد ← روی این نت «حالت Pro» لازم است</div>';
    if (res.length) {
      h += '<div class="wp-top">';
      res.slice(0, 3).forEach(function (x) {
        h += '<div class="wp-ep"><span class="wp-epa" dir="ltr">' + esc(x.ep) + '</span>' + wsaPing(x.rtt) +
          '<span class="wp-tag' + (x.mode === 'awg' ? ' awg' : '') + '">' + (x.mode === 'awg' ? 'AWG' : 'WG') + '</span>' +
          '<span class="wp-loss' + (x.loss ? ' bad' : '') + '"><b dir="ltr">' + faN(x.loss) + '٪</b><small>افت</small></span>' +
          '<button type="button" class="wp-cp" data-cp="' + esc(x.ep) + '" title="کپی">⧉</button></div>';
      });
      h += '</div>';
      var gid = wcGuess(r);
      h += '<div class="wp-save"><label class="wp-sel"><span>ذخیره در دسته:</span><select id="ws-a-cat">';
      wcAll().forEach(function (c) { h += '<option value="' + esc(c.id) + '"' + (c.id === gid ? ' selected' : '') + '>' + esc(c.name) + '</option>'; });
      h += '</select></label><button class="btn sm" id="ws-a-apply">اعمال</button></div>';
      h += '<div class="mut wp-note" id="ws-a-cnt"></div>';
      h += '<details class="wp-acc"><summary>نمایش همه (' + faN(res.length) + ') — انتخاب برای ذخیره</summary><div class="wp-all">';
      res.forEach(function (x, i) {
        h += '<label class="wp-row"><input type="checkbox" class="ws-a-ck" data-ep="' + esc(x.ep) + '" data-m="' + esc(x.mode) + '"' + (i < 10 ? ' checked' : '') + '>' +
          '<span class="mut wp-n">' + faN(i + 1) + '</span><span class="wp-epa" dir="ltr">' + esc(x.ep) + '</span>' +
          '<span class="wp-tag' + (x.mode === 'awg' ? ' awg' : '') + '">' + (x.mode === 'awg' ? 'AWG' : 'WG') + '</span>' + wsaPing(x.rtt) +
          '<span class="wp-loss' + (x.loss ? ' bad' : '') + '"><b dir="ltr">' + faN(x.loss) + '٪</b></span></label>';
      });
      h += '</div></details>';
    }
    var pk = r.ports ? Object.keys(r.ports) : [];
    var rk = r.ranges ? Object.keys(r.ranges) : [];
    if (pk.length || rk.length) {
      h += '<details class="wp-acc"><summary>جزئیات پورت‌ها و رنج‌ها</summary>';
      if (pk.length) {
        pk.sort(function (a, b) { return a - b; });
        var no = 0;
        var ch = pk.map(function (k) {
          var v = r.ports[k] || [];
          var on = v[0] || v[1];
          if (on) no++;
          return '<span class="wp-chip' + (on ? ' on' : '') + '" dir="ltr">' + esc(k) + (on && !(v[0] && v[1]) ? '<small>' + (v[1] ? 'awg' : 'wg') + '</small>' : '') + '</span>';
        }).join('');
        h += '<div class="wp-sub">پورت‌ها — ' + faN(no) + ' باز از ' + faN(pk.length) + '</div><div class="wp-chips">' + ch + '</div>';
      }
      if (rk.length) {
        h += '<div class="wp-sub">رنج‌های IP</div><div class="wp-chips">' + rk.map(function (k) {
          var v = r.ranges[k] || [];
          return '<span class="wp-chip' + (v[0] || v[1] ? ' on' : '') + '" dir="ltr">' + esc(k) + '</span>';
        }).join('') + '</div>';
      }
      h += '</details>';
    }
    h += '</div>';
    out.innerHTML = h;
    function cnt() {
      var n = document.querySelectorAll('.ws-a-ck:checked').length;
      var c = $('ws-a-cnt');
      if (c) c.textContent = faN(Math.min(n, 10)) + ' اندپوینتِ تیک‌خورده (حداکثر ۱۰؛ از «نمایش همه» عوض کنید) جای اندپوینت‌های قبلی همان دسته را می‌گیرد.';
    }
    cnt();
    [].forEach.call(document.querySelectorAll('.ws-a-ck'), function (c) { c.onchange = cnt; });
    [].forEach.call(out.querySelectorAll('.wp-cp'), function (b) { b.onclick = function () { copy(b.getAttribute('data-cp'), 'اندپوینت کپی شد'); }; });
    var ap = $('ws-a-apply');
    if (ap) ap.onclick = function () {
      var eps = [], awgOnly = false, seen = {};
      [].forEach.call(document.querySelectorAll('.ws-a-ck'), function (c) {
        if (!c.checked) return;
        var ep = c.getAttribute('data-ep');
        if (seen[ep] || eps.length >= 10) return;
        seen[ep] = 1;
        eps.push(ep);
      });
      if (!eps.length) { toast('هیچ اندپوینتی تیک نخورده'); return; }
      var hasWg = {};
      res.forEach(function (x) { if (x.mode === 'wg') hasWg[x.ep] = 1; });
      awgOnly = !hasWg[eps[0]];
      var cid = $('ws-a-cat') ? $('ws-a-cat').value : 'general';
      var pro0 = $('warp-pro').checked;
      wcApply(cid, eps.join(WS_NL), awgOnly);
      toast((awgOnly && !pro0 ? 'حالت Pro (AWG) هم روشن شد — ' : '') + 'در دستهٔ «' + ((wcCat(cid) || {}).name || 'عمومی') + '» ذخیره شد');
    };
    wsaHist();
    if (typeof wpStat === 'function') wpStat();
  }
  (function () {
    var hb = $('ws-a-hist');
    if (hb) hb.onclick = function (e) {
      var b = e.target.closest ? e.target.closest('[data-hi]') : null;
      if (!b) return;
      wsaShow(WSA.reports[+b.getAttribute('data-hi')] || null);
      var o = $('ws-a-out');
      if (o && o.scrollIntoView) o.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };
  })();
  $('ws-a-ref').onclick = function () { wsaLoad(false, false); };
  $('ws-a-imp').onclick = function () {
    var t = ($('ws-a-paste').value || '').trim();
    var i = t.indexOf('GWS1:');
    if (i < 0) { toast('کد باید با GWS1: شروع شود'); return; }
    try {
      var bin = atob(t.slice(i + 5).split(' ').join('').split(WS_NL).join('')), u8 = new Uint8Array(bin.length);
      for (var k = 0; k < bin.length; k++) u8[k] = bin.charCodeAt(k);
      var o = JSON.parse(new TextDecoder().decode(u8));
      o.at = Date.now();
      o.isp = o.isp || 'کد دستی';
      wsaShow(o);
      toast('نتیجه نمایش داده شد');
    } catch (e) { toast('کد نامعتبر است'); }
  };
  (function () {
    var box = $('ws-box');
    if (!box || !window.IntersectionObserver) return;
    var io = new IntersectionObserver(function (en) {
      if (en.some(function (e) { return e.isIntersecting; })) { io.disconnect(); wsaLoad(true, false); }
    });
    io.observe(box);
  })();
  var warpLinks = [];
  function warpDownloadZip(b64, fname) {
    var bin = atob(b64), u8 = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
    var blob = new Blob([u8], { type: 'application/zip' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = fname;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 900);
  }
  function warpQrShow(uri) {
    var ov = document.createElement('div');
    ov.style.cssText = 'position:fixed;inset:0;background:rgba(6,8,12,.74);z-index:99999;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:12px;padding:16px';
    var card = document.createElement('div');
    card.style.cssText = 'background:#fff;padding:14px;border-radius:14px;max-width:92vw;overflow:auto';
    try { var qr = qrcode(0, 'M'); qr.addData(uri); qr.make(); card.innerHTML = qr.createSvgTag(4, 2); }
    catch (e) { card.textContent = 'QR error'; }
    var cap = document.createElement('div');
    cap.style.cssText = 'color:#e8ecf3;font-size:11px;direction:ltr;text-align:center;max-width:440px;word-break:break-all;font-family:monospace';
    cap.textContent = uri;
    var btn = document.createElement('button');
    btn.textContent = 'بستن';
    btn.style.cssText = 'padding:8px 22px;border-radius:10px;border:none;background:#fff;color:#111;font-weight:800;cursor:pointer';
    ov.appendChild(card); ov.appendChild(cap); ov.appendChild(btn);
    var close = function () { if (ov.parentNode) ov.parentNode.removeChild(ov); };
    ov.onclick = function (e) { if (e.target === ov) close(); };
    btn.onclick = close;
    document.body.appendChild(ov);
  }
  $('btn-warp-build').onclick = function () {
    var u = $('warp-user-sel').value;
    if (!u) { $('warp-build-msg').textContent = 'اول کاربر را بالا انتخاب کنید'; return; }
    var eps = $('warp-eps-ta').value.split('\\n').map(function (x) { return x.trim(); }).filter(Boolean);
    if (!eps.length) { $('warp-build-msg').textContent = 'حداقل یک اندپوینت لازم است'; return; }
    $('warp-build-msg').textContent = 'در حال ساخت پیکربندی‌ها…';
    api('POST', '/api/warp', { action: 'build', user: u, pro: $('warp-build-mode').value === 'pro', endpoints: eps }, function (j, s) {
      if (s !== 200) { $('warp-build-msg').textContent = j.error || 'خطا'; return; }
      warpLinks = (j.links || []);
      warpDownloadZip(j.zip, 'warp-' + (j.userName || 'user').replace(/[^A-Za-z0-9_-]/g, '') + (j.pro ? '-pro' : '') + '.zip');
      $('warp-build-msg').textContent = 'دانلود شد: ' + (j.files || []).length + ' فایل، ' + warpLinks.length + ' لینک' + (j.pro ? ' (Pro)' : '');
      toast('زیپ وارپ ساخته و دانلود شد');
    });
  };
  $('btn-warp-qr').onclick = function () {
    if (!warpLinks.length) { $('warp-build-msg').textContent = 'اول بیلدر را اجرا کنید تا لینک‌ها ساخته شوند'; return; }
    warpQrShow(warpLinks[0].uri);
  };
  $('btn-warp-copy').onclick = function () {
    if (!warpLinks.length) { $('warp-build-msg').textContent = 'اول بیلدر را اجرا کنید تا لینک‌ها ساخته شوند'; return; }
    copy(warpLinks[0].uri, 'لینک وارپ کپی شد');
  };
  /* ---------- دسته‌های اندپوینت وارپ: «عمومی» + دسته‌های دلخواه + انتخاب دسته برای هر کاربر ---------- */
  var WC = { cats: [], users: {}, cur: 'general', gen: null };
  var WC_NL = String.fromCharCode(10);
  var wcSave0 = $('btn-warp-save').onclick;
  function wcLines(t) { return String(t || '').split(WC_NL).map(function (x) { return x.trim(); }).filter(Boolean); }
  function wcCat(id) { for (var i = 0; i < WC.cats.length; i++) if (WC.cats[i].id === id) return WC.cats[i]; return null; }
  function wcAll() { return [{ id: 'general', name: 'عمومی' }].concat(WC.cats); }
  function wcTabs() {
    var box = $('wc-tabs');
    box.innerHTML = '';
    wcAll().forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn sm' + (c.id === WC.cur ? '' : ' ghost');
      b.style.fontSize = '11.5px';
      b.textContent = c.name + (c.id !== 'general' ? ' (' + faN((c.eps || []).length) + ')' : '');
      b.onclick = function () { wcSwitch(c.id); };
      box.appendChild(b);
    });
    var add = document.createElement('button');
    add.type = 'button';
    add.className = 'btn ghost sm';
    add.style.fontSize = '11.5px';
    add.textContent = '+ دستهٔ جدید';
    add.onclick = wcNew;
    box.appendChild(add);
    var cus = WC.cur !== 'general';
    $('wc-tools').style.display = cus ? 'flex' : 'none';
    $('wc-cur').textContent = cus ? 'دستهٔ «' + (wcCat(WC.cur) || {}).name + '»' : 'دستهٔ «عمومی» — پیش‌فرض همهٔ کاربران';
    $('btn-warp-save').textContent = cus ? 'ذخیرهٔ دستهٔ «' + (wcCat(WC.cur) || {}).name + '»' : 'ذخیرهٔ دستهٔ «عمومی»';
  }
  function wcSwitch(id) {
    if (WC.cur === 'general') WC.gen = $('warp-eps-ta').value;
    else { var c0 = wcCat(WC.cur); if (c0) c0.draft = $('warp-eps-ta').value; }
    WC.cur = id;
    if (id === 'general') { if (WC.gen != null) $('warp-eps-ta').value = WC.gen; }
    else { var c = wcCat(id); $('warp-eps-ta').value = c ? (c.draft != null ? c.draft : (c.eps || []).join(WC_NL)) : ''; }
    wcTabs();
  }
  function wcLoad() {
    api('POST', '/_my/api/warpcats', { action: 'get' }, function (j) {
      if (!j || !j.ok) return;
      WC.cats = j.cats || [];
      WC.users = j.users || {};
      WC.cur = 'general';
      WC.gen = null;
      wcTabs();
      wcUser();
    });
  }
  function wcNew() {
    var n = prompt('اسم دستهٔ جدید (مثلاً ایرانسل، شاتل، فیبر خانه):');
    if (!n || !n.trim()) return;
    api('POST', '/_my/api/warpcats', { action: 'save-cat', name: n.trim(), eps: [] }, function (j, s) {
      if (s !== 200 || !j.ok) { toast((j && j.error) || 'خطا'); return; }
      WC.cats = j.cats; WC.users = j.users;
      wcSwitch(j.cat.id);
      wcUser();
      $('warp-msg').textContent = 'دسته ساخته شد — اندپوینت‌هایش را بنویسید (یا از تب «اسکن» اعمال کنید) و ذخیره را بزنید';
    });
  }
  $('wc-ren').onclick = function () {
    var c = wcCat(WC.cur);
    if (!c) return;
    var n = prompt('اسم جدید دسته:', c.name);
    if (!n || !n.trim() || n.trim() === c.name) return;
    api('POST', '/_my/api/warpcats', { action: 'save-cat', id: c.id, name: n.trim() }, function (j, s) {
      if (s !== 200 || !j.ok) { toast((j && j.error) || 'خطا'); return; }
      c.name = j.cat.name;
      wcTabs(); wcUser();
      toast('اسم دسته عوض شد');
    });
  };
  $('wc-del').onclick = function () {
    var c = wcCat(WC.cur);
    if (!c || !confirm('دستهٔ «' + c.name + '» حذف شود؟ کاربرانی که فقط همین دسته را داشتند به «عمومی» برمی‌گردند.')) return;
    api('POST', '/_my/api/warpcats', { action: 'del-cat', id: c.id }, function (j, s) {
      if (s !== 200 || !j.ok) { toast((j && j.error) || 'خطا'); return; }
      WC.cats = j.cats; WC.users = j.users;
      WC.cur = 'general';
      if (WC.gen != null) $('warp-eps-ta').value = WC.gen;
      wcTabs(); wcUser();
      toast('دسته حذف شد');
    });
  };
  function wcSettings(genTxt) {
    return { action: 'save-settings', warpEnabled: $('warp-enabled').checked, warpMode: $('warp-mode').value, warpPro: $('warp-pro').checked, warpEndpoints: wcLines(genTxt), warpManualConf: $('warp-manual').value };
  }
  $('btn-warp-save').onclick = function () {
    if (WC.cur === 'general') return wcSave0.call(this);
    var c = wcCat(WC.cur);
    if (!c) return;
    var eps = wcLines($('warp-eps-ta').value);
    $('warp-msg').textContent = 'در حال ذخیره…';
    api('POST', '/_my/api/warpcats', { action: 'save-cat', id: c.id, eps: eps }, function (j, s) {
      if (s !== 200 || !j.ok) { $('warp-msg').textContent = (j && j.error) || 'خطا'; return; }
      c.eps = j.cat.eps;
      c.draft = null;
      $('warp-eps-ta').value = c.eps.join(WC_NL);
      api('POST', '/api/warp', wcSettings(WC.gen), function (j2, s2) {
        $('warp-msg').textContent = s2 === 200 ? 'دستهٔ «' + c.name + '» با ' + faN(c.eps.length) + ' اندپوینت ذخیره شد' + (eps.length > c.eps.length ? ' (موارد نامعتبر/تکراری یا بیش از ۱۰ حذف شد)' : '') : ((j2 && j2.error) || 'خطا در ذخیرهٔ تنظیمات');
        if (s2 === 200) toast('ذخیره شد');
        wcTabs();
      });
    });
  };
  function wcUser() {
    var box = $('wc-user');
    var u = $('warp-user-sel').value;
    if (!box) return;
    if (!u) { box.innerHTML = ''; return; }
    var sel = WC.users[u] && WC.users[u].length ? WC.users[u] : ['general'];
    box.innerHTML = '<div class="mut" style="margin-bottom:5px">دسته‌های وارپ این کاربر — در صفحهٔ اشتراکش برای هر دسته دکمهٔ دانلود جدا می‌آید:</div>';
    var row = document.createElement('div');
    row.style.cssText = 'display:flex;gap:14px;flex-wrap:wrap';
    wcAll().forEach(function (c) {
      var l = document.createElement('label');
      l.style.cssText = 'display:flex;align-items:center;gap:6px;font-size:12.5px';
      var ck = document.createElement('input');
      ck.type = 'checkbox';
      ck.style.cssText = 'width:15px;height:15px';
      ck.checked = sel.indexOf(c.id) >= 0;
      ck.setAttribute('data-wc', c.id);
      ck.onchange = wcUserSave;
      l.appendChild(ck);
      l.appendChild(document.createTextNode(c.name + (c.id !== 'general' && !(c.eps || []).length ? ' (خالی)' : '')));
      row.appendChild(l);
    });
    box.appendChild(row);
  }
  function wcUserSave() {
    var u = $('warp-user-sel').value;
    if (!u) return;
    var ids = [].filter.call(document.querySelectorAll('#wc-user input[data-wc]'), function (c) { return c.checked; }).map(function (c) { return c.getAttribute('data-wc'); });
    api('POST', '/_my/api/warpcats', { action: 'set-user', uuid: u, ids: ids }, function (j, s) {
      if (s !== 200 || !j.ok) { toast((j && j.error) || 'خطا'); return; }
      WC.users = j.users;
      if (!ids.length) wcUser();
      toast(ids.length ? 'دسته‌های این کاربر ذخیره شد' : 'هیچ دسته‌ای نماند — «عمومی» برایش فعال شد');
    });
  }
  function wcGuess(r) {
    var a = String((r && (r.asn || r.isp)) || '').toLowerCase();
    var map = [['irancell', 'ایرانسل'], ['mtn', 'ایرانسل'], ['mobile communication company of iran', 'همراه'], ['mci', 'همراه'], ['rightel', 'رایتل'], ['telecommunication company of iran', 'مخابرات'], ['tci', 'مخابرات'], ['shatel', 'شاتل'], ['pars online', 'پارس'], ['asiatech', 'آسیاتک'], ['mobinnet', 'مبین'], ['hiweb', 'وب']];
    for (var i = 0; i < map.length; i++) {
      if (a.indexOf(map[i][0]) < 0) continue;
      for (var k = 0; k < WC.cats.length; k++) if (WC.cats[k].name.indexOf(map[i][1]) >= 0) return WC.cats[k].id;
    }
    return 'general';
  }
  function wcApply(id, txt, awgOnly) {
    if (WC.cur !== id) wcSwitch(id);
    $('warp-eps-ta').value = txt;
    if (awgOnly && !$('warp-pro').checked) $('warp-pro').checked = true;
    $('btn-warp-save').click();
  }
  $('warp-user-sel').addEventListener('change', wcUser);
  new MutationObserver(wcUser).observe($('warp-user-sel'), { childList: true });
  var wcWl0 = warpLoad;
  /* ---------- دسته‌های آی‌پی تمیز اپراتورها + تعداد آی‌پی هر کاربر ---------- */
  var IPC = { cats: [], defs: [], cur: 'mci', loaded: false };
  var IPC_NL = String.fromCharCode(10);
  var IPC_NS = [0, 1, 2, 3, 5];
  function ipcCat(id) { for (var i = 0; i < IPC.cats.length; i++) if (IPC.cats[i].id === id) return IPC.cats[i]; return null; }
  function ipcLines(t) { return String(t || '').split(IPC_NL).join(' ').split(',').join(' ').split(';').join(' ').split(String.fromCharCode(9)).join(' ').split(' ').map(function (x) { return x.trim(); }).filter(Boolean); }
  function ipcOpsSync() {
    if (!IPC.cats.length) return;
    var o = {};
    IPC.cats.forEach(function (c) { o[c.id] = { fa: c.name }; });
    S.ops = o;
    try { fillFpSelects(); } catch (e) {}
  }
  function ipcTabs() {
    var box = $('ipc-tabs'); if (!box) return;
    box.innerHTML = '';
    IPC.cats.forEach(function (c) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn sm' + (c.id === IPC.cur ? '' : ' ghost');
      b.style.fontSize = '11.5px';
      b.textContent = c.name + ' (' + faN((c.ips || []).length) + ')';
      b.onclick = function () { ipcSwitch(c.id); };
      box.appendChild(b);
    });
    var add = document.createElement('button');
    add.type = 'button';
    add.className = 'btn ghost sm';
    add.style.fontSize = '11.5px';
    add.style.borderStyle = 'dashed';
    add.textContent = '+ دستهٔ جدید';
    add.onclick = ipcNew;
    box.appendChild(add);
    var c = ipcCat(IPC.cur) || {};
    var def = IPC.defs.indexOf(IPC.cur) >= 0;
    $('ipc-cur').textContent = 'دستهٔ «' + (c.name || '') + '»';
    $('ipc-del').style.display = def ? 'none' : '';
    $('ipc-hint').textContent = 'هر خط یک آی‌پی یا دامنه (حداکثر ۱۰۰) — کاربرانِ ' + (c.name || '') + ' با هر آپدیت اشتراک به تعداد انتخاب‌شده آی‌پی رندوم از این لیست می‌گیرند. دستهٔ خالی یعنی کانفیگ اضافه‌ای ساخته نمی‌شود.';
    ipcTagEx();
    var sel = $('ipc-scan-cat');
    if (sel) {
      var v = sel.value;
      sel.innerHTML = '';
      IPC.cats.forEach(function (x) {
        var o = document.createElement('option');
        o.value = x.id; o.textContent = x.name + ' (' + faN((x.ips || []).length) + ')';
        sel.appendChild(o);
      });
      sel.value = ipcCat(v) ? v : IPC.cur;
    }
  }
  function ipcTagClean(v) {
    var t = String(v || '').toUpperCase(), o = '';
    for (var i = 0; i < t.length && o.length < 16; i++) { var ch = t.charAt(i); if ((ch >= 'A' && ch <= 'Z') || (ch >= '0' && ch <= '9') || ch === '_' || ch === '-') o += ch; }
    return o;
  }
  function ipcTagEx() {
    var c = ipcCat(IPC.cur) || {};
    var t = ipcTagClean($('ipc-tag').value) || (IPC.defs.indexOf(IPC.cur) >= 0 ? String(IPC.cur).toUpperCase() : String(c.name || '').split(' ').join('_'));
    $('ipc-tagex').textContent = '★ GOD-ali-' + t + '-TLS-443-104.17.42.18';
  }
  $('ipc-tag').addEventListener('input', ipcTagEx);
  function ipcSwitch(id) {
    var c0 = ipcCat(IPC.cur); if (c0) { c0.draft = $('ipc-ta').value; c0.tdraft = $('ipc-tag').value; }
    IPC.cur = id;
    var c = ipcCat(id);
    $('ipc-ta').value = c ? (c.draft != null ? c.draft : (c.ips || []).join(IPC_NL)) : '';
    $('ipc-tag').value = c ? (c.tdraft != null ? c.tdraft : (c.tag || '')) : '';
    $('ipc-msg').textContent = '';
    ipcTabs();
  }
  function ipcApply(j, keepDraft) {
    var drafts = {};
    var tdr = {};
    if (keepDraft) IPC.cats.forEach(function (c) { if (c.draft != null) drafts[c.id] = c.draft; if (c.tdraft != null) tdr[c.id] = c.tdraft; });
    IPC.cats = j.cats || IPC.cats;
    IPC.cats.forEach(function (c) { if (drafts[c.id] != null) c.draft = drafts[c.id]; if (tdr[c.id] != null) c.tdraft = tdr[c.id]; });
    if (j.defs) IPC.defs = j.defs;
    if (!ipcCat(IPC.cur) && IPC.cats[0]) IPC.cur = IPC.cats[0].id;
    ipcOpsSync();
  }
  function ipcLoad() {
    api('POST', '/_my/api/ipcats', { action: 'get' }, function (j) {
      if (!j || !j.ok) return;
      IPC.loaded = true;
      ipcApply(j, false);
      var c = ipcCat(IPC.cur);
      $('ipc-ta').value = c ? (c.ips || []).join(IPC_NL) : '';
      $('ipc-tag').value = c ? (c.tag || '') : '';
      ipcTabs();
    });
  }
  function ipcErr(j) { toast((j && j.error) || 'خطا'); }
  function ipcNew() {
    var n = prompt('اسم دستهٔ جدید (مثلاً شاتل، پارس‌آنلاین، آسیاتک):');
    if (!n || !n.trim()) return;
    var tg = prompt('برچسب انگلیسی برای اسم کانفیگ‌ها (مثلاً SHATEL) — اختیاری؛ خالی بماند همان اسم فارسی می‌آید:', '');
    api('POST', '/_my/api/ipcats', { action: 'save-cat', name: n.trim(), tag: ipcTagClean(tg) }, function (j, s) {
      if (s !== 200 || !j.ok) { ipcErr(j); return; }
      var c0 = ipcCat(IPC.cur); if (c0) { c0.draft = $('ipc-ta').value; c0.tdraft = $('ipc-tag').value; }
      ipcApply(j, true);
      IPC.cur = j.cat.id;
      $('ipc-ta').value = '';
      $('ipc-tag').value = j.cat.tag || '';
      ipcTabs();
      $('ipc-msg').textContent = 'دسته ساخته شد — در فرم کاربر هم به‌عنوان اپراتور انتخاب‌شدنی است';
    });
  }
  $('ipc-ren').onclick = function () {
    var c = ipcCat(IPC.cur); if (!c) return;
    var n = prompt('اسم جدید دسته:', c.name);
    if (!n || !n.trim() || n.trim() === c.name) return;
    api('POST', '/_my/api/ipcats', { action: 'save-cat', id: c.id, name: n.trim() }, function (j, s) {
      if (s !== 200 || !j.ok) { ipcErr(j); return; }
      var c0 = ipcCat(IPC.cur); if (c0) { c0.draft = $('ipc-ta').value; c0.tdraft = $('ipc-tag').value; }
      ipcApply(j, true);
      ipcTabs();
      toast('اسم دسته عوض شد');
    });
  };
  $('ipc-del').onclick = function () {
    var c = ipcCat(IPC.cur); if (!c) return;
    if (!confirm('دستهٔ «' + c.name + '» حذف شود؟ کاربرانی که این اپراتور را داشتند دیگر کانفیگ اضافه نمی‌گیرند (بقیهٔ کانفیگ‌هایشان سر جایش است).')) return;
    api('POST', '/_my/api/ipcats', { action: 'del-cat', id: c.id }, function (j, s) {
      if (s !== 200 || !j.ok) { ipcErr(j); return; }
      ipcApply(j, true);
      IPC.cur = IPC.cats[0] ? IPC.cats[0].id : 'mci';
      var c2 = ipcCat(IPC.cur);
      $('ipc-ta').value = c2 ? (c2.draft != null ? c2.draft : (c2.ips || []).join(IPC_NL)) : '';
      $('ipc-tag').value = c2 ? (c2.tdraft != null ? c2.tdraft : (c2.tag || '')) : '';
      ipcTabs();
      toast('دسته حذف شد');
    });
  };
  $('ipc-save').onclick = function () {
    var c = ipcCat(IPC.cur); if (!c) return;
    var ips = ipcLines($('ipc-ta').value);
    var btn = this; btn.disabled = true;
    api('POST', '/_my/api/ipcats', { action: 'save-cat', id: c.id, ips: ips, tag: ipcTagClean($('ipc-tag').value) }, function (j, s) {
      btn.disabled = false;
      if (s !== 200 || !j.ok) { ipcErr(j); return; }
      ipcApply(j, true);
      var c2 = ipcCat(IPC.cur);
      if (c2) { c2.draft = null; c2.tdraft = null; $('ipc-ta').value = (c2.ips || []).join(IPC_NL); $('ipc-tag').value = c2.tag || ''; }
      ipcTabs();
      var bad = ips.length - (c2 ? c2.ips.length : 0);
      $('ipc-msg').textContent = 'ذخیره شد — ' + faN(c2 ? c2.ips.length : 0) + ' آی‌پی' + (bad > 0 ? ' (' + faN(bad) + ' مورد تکراری/نامعتبر کنار گذاشته شد)' : '');
    });
  };
  /* ذخیرهٔ نتیجهٔ اسکن در دسته — اسکنر قبلی دست نمی‌خورد */
  (function () {
    var res = $('scan-res'), row = $('ipc-scanrow');
    if (!res || !row) return;
    var sync = function () { row.style.display = res.querySelector('.scan-ck') ? 'flex' : 'none'; };
    try { new MutationObserver(sync).observe(res, { childList: true }); } catch (e) {}
    sync();
  })();
  $('ipc-scan-apply').onclick = function () {
    var id = $('ipc-scan-cat').value, c = ipcCat(id);
    var ips = [], cks = document.querySelectorAll('.scan-ck');
    for (var i = 0; i < cks.length; i++) if (cks[i].checked) ips.push(cks[i].value);
    if (!c) { toast('اول یک دسته انتخاب کن'); return; }
    if (!ips.length) { toast('هیچ آی‌پی‌ای تیک نخورده'); return; }
    var btn = this; btn.disabled = true;
    api('POST', '/_my/api/ipcats', { action: 'add-ips', id: id, ips: ips }, function (j, s) {
      btn.disabled = false;
      if (s !== 200 || !j.ok) { ipcErr(j); return; }
      var c0 = ipcCat(IPC.cur); if (c0) { c0.draft = $('ipc-ta').value; c0.tdraft = $('ipc-tag').value; }
      ipcApply(j, true);
      var c2 = ipcCat(id);
      if (c2) { c2.draft = null; if (IPC.cur === id) $('ipc-ta').value = (c2.ips || []).join(IPC_NL); }
      ipcTabs();
      toast(faN(j.added || 0) + ' آی‌پی به دستهٔ «' + (c2 ? c2.name : '') + '» اضافه شد' + ((j.added || 0) < ips.length ? ' (بقیه تکراری بودند یا سقف ۱۰۰ پر شد)' : ''));
    });
  };
  /* انتخاب تعداد آی‌پی در فرم ساخت/ویرایش — فقط وقتی اپراتور انتخاب شده */
  var IPC_N = { nu: 0, ed: 0 };
  function ipcChips(p) {
    var box = $(p + '-ipn'); if (!box) return;
    box.innerHTML = '';
    IPC_NS.forEach(function (n) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn sm' + (IPC_N[p] === n ? '' : ' ghost');
      b.style.minWidth = '0'; b.style.justifyContent = 'center';
      b.textContent = n ? faN(n) : 'هیچ';
      b.onclick = function () { IPC_N[p] = n; ipcSync(p); };
      box.appendChild(b);
    });
  }
  function ipcSync(p) {
    var el = $(p + '-op'), w = $(p + '-ipnw');
    if (!el || !w) return;
    var op = el.value || '';
    w.style.display = op ? '' : 'none';
    var nm = (S.ops[op] || PK_OPS[op] || {}).fa || op;
    $(p + '-ipnl').textContent = 'تعداد آی‌پی تمیز ' + nm;
    var c = ipcCat(op), cnt = c ? (c.ips || []).length : -1;
    var n = IPC_N[p];
    $(p + '-ipnh').textContent = !n ? 'هیچ = بدون کانفیگ اضافه؛ اشتراک دقیقاً مثل قبل می‌ماند.' :
      'با هر آپدیت اشتراک، ' + faN(n) + ' آی‌پی رندوم از دستهٔ ' + nm + ' برای هر پورت کاربر اضافه می‌شود — بقیهٔ کانفیگ‌ها تغییری نمی‌کنند.' + (cnt === 0 ? ' (این دسته فعلاً خالی است)' : '');
    ipcChips(p);
  }
  function ipcSetN(p, n) { n = +n || 0; IPC_N[p] = IPC_NS.indexOf(n) >= 0 ? n : (n > 0 ? 5 : 0); ipcSync(p); }
  function ipcGetN(p) { var el = $(p + '-op'); return el && el.value ? IPC_N[p] : 0; }
  var _ipcPR = pkRender;
  pkRender = function (el) { _ipcPR(el); if (el && (el.id === 'nu-op' || el.id === 'ed-op')) ipcSync(el.id.slice(0, 2)); };
  ipcSync('nu'); ipcSync('ed');
  ipcLoad();
  /* ---------- کارت «آی‌پی تمیز»: زبانه‌های دلخواه / دسته‌های اپراتور / اسکنر ---------- */
  (function () {
    var box = $('ipt-tabs'); if (!box) return;
    var cur = 'cus';
    try { cur = localStorage.getItem('god-iptab') || 'cus'; } catch (e) {}
    function show(t) {
      var ok = false;
      box.querySelectorAll('button').forEach(function (b) { if (b.getAttribute('data-ipt') === t) ok = true; });
      if (!ok) t = 'cus';
      box.querySelectorAll('button').forEach(function (b) { b.className = 'btn sm' + (b.getAttribute('data-ipt') === t ? '' : ' ghost'); });
      document.querySelectorAll('.ipt-pane').forEach(function (p) { p.style.display = p.getAttribute('data-ipt') === t ? '' : 'none'; });
      try { localStorage.setItem('god-iptab', t); } catch (e) {}
    }
    box.querySelectorAll('button').forEach(function (b) { b.onclick = function () { show(b.getAttribute('data-ipt')); }; });
    show(cur);
  })();
  warpLoad = function () { wcWl0(); wcLoad(); };
  /* ---------- صفحهٔ جدای وارپ: تب‌ها، نوار وضعیت، لیست کاربران با دسته‌ها ---------- */
  var WP = { accs: [], j: null, tab: 'set', opened: false, at: 0 };
  function wpTab(t) {
    if (!document.querySelector('#sec-warp .wp-pane[data-wp="' + t + '"]')) t = 'set';
    WP.tab = t;
    [].forEach.call(document.querySelectorAll('#wp-tabs [data-wt]'), function (b) { b.className = 'btn sm' + (b.getAttribute('data-wt') === t ? '' : ' ghost'); });
    [].forEach.call(document.querySelectorAll('#sec-warp .wp-pane'), function (p) { p.classList.toggle('act', p.getAttribute('data-wp') === t); });
    var slot = document.querySelector('#sec-warp .wp-uslot[data-slot="' + t + '"]');
    var us = $('wp-usel');
    if (us) {
      if (slot) slot.appendChild(us);
      us.style.display = slot ? '' : 'none';
    }
    try { localStorage.setItem('god-wtab', t); } catch (e) {}
    if (t === 'users') wpRender();
  }
  function wpStat() {
    var b = $('wp-stat');
    if (!b || !WP.j) return;
    var j = WP.j;
    var h = j.warpEnabled ? '<span class="wp-pill ok">وارپ روشن ✓</span>' : '<span class="wp-pill off">وارپ خاموش</span>';
    if (j.warpPro) h += '<span class="wp-pill gold">Pro</span>';
    if (j.warpMode === 'manual') h += '<span class="wp-pill">کلید دستی</span>';
    h += '<span class="wp-pill">' + faN(wcAll().length) + ' دسته</span>';
    var n = 0;
    WP.accs.forEach(function (a) { if (a.has) n++; });
    h += '<span class="wp-pill">' + faN(n) + ' کاربر با اکانت</span>';
    var r = WSA.reports && WSA.reports[0];
    if (r) h += '<span class="wp-pill">آخرین اسکن: ' + esc(wsaName(r)) + ' · ' + esc(wsaAgo(r.at)) + '</span>';
    b.innerHTML = h;
  }
  function wpUserCats(u) { var s = WC.users[u]; return s && s.length ? s : ['general']; }
  function wpMenuClose() { var m = document.querySelector('#sec-warp .wp-menu'); if (m) m.parentNode.removeChild(m); }
  function wpSelUser(uuid) {
    var s = $('warp-user-sel');
    s.value = uuid;
    s.dispatchEvent(new Event('change'));
  }
  function wpAct(act, a) {
    wpMenuClose();
    if (act === 'new') { wpSelUser(a.uuid); $('btn-warp-new').onclick(); }
    else if (act === 'revoke') { wpSelUser(a.uuid); $('btn-warp-revoke').onclick(); }
    else if (act === 'scan' || act === 'file') { wpSelUser(a.uuid); wpTab(act); }
  }
  function wpMenu(card, a) {
    var open = card.querySelector('.wp-menu');
    wpMenuClose();
    if (open) return;
    var m = document.createElement('div');
    m.className = 'wp-menu';
    var items = a.has ? [['scan', 'دستور اسکن با این کاربر'], ['file', 'فایل و QR این کاربر'], ['revoke', 'ابطال اکانت وارپ', 'dg']] : [['new', 'ساخت اکانت وارپ']];
    items.forEach(function (it) {
      var b = document.createElement('button');
      b.type = 'button';
      b.textContent = it[1];
      if (it[2]) b.className = it[2];
      b.onclick = function (e) { e.stopPropagation(); wpAct(it[0], a); };
      m.appendChild(b);
    });
    card.appendChild(m);
  }
  function wpToggle(a, id, btn) {
    var cur = wpUserCats(a.uuid).slice();
    var i = cur.indexOf(id);
    if (i >= 0) cur.splice(i, 1); else cur.push(id);
    btn.classList.toggle('on');
    api('POST', '/_my/api/warpcats', { action: 'set-user', uuid: a.uuid, ids: cur }, function (j, s) {
      if (s !== 200 || !j || !j.ok) { toast((j && j.error) || 'خطا'); wpRender(); return; }
      WC.users = j.users;
      wpRender();
      toast(cur.length ? 'دسته‌های «' + (a.name || '') + '» ذخیره شد' : 'هیچ دسته‌ای نماند — «عمومی» برایش فعال شد');
    });
  }
  function wpRender() {
    var box = $('wp-users');
    if (!box || !WP.j) return;
    wpStat();
    var accs = WP.accs;
    if (!accs.length) { box.innerHTML = '<div class="wp-empty">هنوز کاربری نیست — اول از صفحهٔ «کاربران» یک کاربر بسازید.</div>'; return; }
    box.innerHTML = '';
    accs.forEach(function (a) {
      var c = document.createElement('div');
      c.className = 'wp-ucard';
      var sel = wpUserCats(a.uuid);
      var h = '<div class="wp-uh"><span class="wp-un"></span>' + (a.has ? '<span class="wp-ub ok">' + (a.manual ? 'کلید دستی' : 'اکانت دارد') + '</span>' : '<span class="wp-ub no">بدون اکانت</span>') + '<span class="wp-sp"></span>';
      if (!a.has) h += '<button type="button" class="btn ghost sm" data-act="new" style="font-size:11px;padding:5px 11px">ساخت اکانت</button>';
      h += '<button type="button" class="wp-dots" data-act="menu" title="گزینه‌ها">⋯</button></div><div class="wp-cats"></div>';
      c.innerHTML = h;
      c.querySelector('.wp-un').textContent = a.name || '?';
      var cb = c.querySelector('.wp-cats');
      wcAll().forEach(function (k) {
        var em = k.id !== 'general' && !(k.eps || []).length;
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'wp-cat' + (sel.indexOf(k.id) >= 0 ? ' on' : '') + (em ? ' em' : '');
        b.textContent = k.name;
        if (em) b.title = 'این دسته هنوز اندپوینت ندارد';
        b.onclick = function (e) { e.stopPropagation(); wpToggle(a, k.id, b); };
        cb.appendChild(b);
      });
      var nb = c.querySelector('[data-act="new"]');
      if (nb) nb.onclick = function (e) { e.stopPropagation(); wpAct('new', a); };
      c.querySelector('[data-act="menu"]').onclick = function (e) { e.stopPropagation(); wpMenu(c, a); };
      box.appendChild(c);
    });
  }
  function wpOpen() {
    if (!WP.opened) { WP.opened = true; wsaLoad(true, false); }
    if (Date.now() - WP.at > 20000) warpLoad();
    wpTab(WP.tab);
  }
  (function () {
    var sec = $('sec-warp');
    if (!sec) return;
    sec.addEventListener('click', function (e) {
      var q = e.target.closest ? e.target.closest('.wp-q') : null;
      if (q) {
        e.preventDefault();
        e.stopPropagation();
        var hp = $(q.getAttribute('data-help'));
        if (hp) hp.hidden = !hp.hidden;
        return;
      }
      if (!(e.target.closest && e.target.closest('.wp-menu'))) wpMenuClose();
    });
    [].forEach.call(document.querySelectorAll('#wp-tabs [data-wt]'), function (b) {
      b.onclick = function () { $('warp-msg').textContent = ''; wpTab(b.getAttribute('data-wt')); };
    });
    var t0 = 'set';
    try { t0 = localStorage.getItem('god-wtab') || 'set'; } catch (e) {}
    wpTab(t0);
    $('wp-set-save').onclick = function () {
      var gen = WC.cur === 'general' ? $('warp-eps-ta').value : WC.gen;
      if (gen == null) gen = ((WP.j && WP.j.warpEndpoints) || []).join(WC_NL);
      $('warp-msg').textContent = 'در حال ذخیره…';
      api('POST', '/api/warp', wcSettings(gen), function (j, s) {
        $('warp-msg').textContent = s === 200 ? 'تنظیمات وارپ ذخیره شد ✓' : ((j && j.error) || 'خطا');
        if (s !== 200) return;
        toast('تنظیمات وارپ ذخیره شد');
        if (WP.j) { WP.j.warpEnabled = $('warp-enabled').checked; WP.j.warpPro = $('warp-pro').checked; WP.j.warpMode = $('warp-mode').value; }
        if ($('warp-manual').value) { $('warp-manual').value = ''; WP.j.hasManual = true; warpManualPh(WP.j); }
        wpStat();
      });
    };
    var nb = $('nu-back');
    if (nb) nb.onclick = function () { go('users'); };
    var wpWu0 = wcUser;
    wcUser = function () { wpWu0(); wpRender(); };
  })();
  warpLoad();
  /* ---------- مخزن آی‌پی: تست همه + افزودن همه ---------- */
  $('btn-repo-testall').onclick = function () {
    var btn = this;
    var items = Array.prototype.slice.call(($('proxyrepo') || {}).querySelectorAll ? $('proxyrepo').querySelectorAll('.rpit') : []);
    if (!items.length) return;
    btn.disabled = true;
    $('repo-msg').textContent = 'در حال تست…';
    var i = 0;
    (function next() {
      if (i >= items.length) { $('repo-msg').textContent = 'تست همه انجام شد — زمان‌ها زیر هر آی‌پی نمایش داده شد'; btn.disabled = false; return; }
      var it = items[i++];
      var host = it.querySelector('.rpt b').textContent;
      var sp = it.querySelector('.rpt span');
      it.classList.add('testing');
      api('POST', '/api/proxytest', { ${_k(160)}: host }, function (j) {
        it.classList.remove('testing');
        sp.textContent = j && j.ok ? 'وصل شد — ' + faN(j.ms || 0) + ' ms' : 'قطع یا ناموفق';
        next();
      });
    })();
  };
  $('btn-repo-addall').onclick = function () {
    var list = curProxyList().slice();
    IPREPO.forEach(function (r) { if (list.indexOf(r.h) < 0 && list.length < 30) list.push(r.h); });
    saveProxyList(list, 'همه آی‌پی‌های مخزن اضافه و ذخیره شد');
  };
  $('cp-suball').onclick = function () { copy($('set-suburl').textContent, 'لینک اشتراک مدیر کپی شد'); };

  /* ---------- تأیید ---------- */
  function showConfirm(text, cb) { $('mc-text').textContent = text; S.confirmCb = cb; $('m-confirm').classList.remove('hide'); }
  $('mc-yes').onclick = function () { $('m-confirm').classList.add('hide'); if (S.confirmCb) S.confirmCb(); };
  $('mc-no').onclick = function () { $('m-confirm').classList.add('hide'); };
  ['m-links', 'm-edit', 'm-confirm'].forEach(function (id) {
    $(id).addEventListener('click', function (e) { if (e.target === this && id !== 'm-links') this.classList.add('hide'); });
  });

  /* ---------- ربات تلگرام ---------- */
  function renderBot(j) {
    var badge = $('tgbot-badge');
    if (!badge) return;
    var conn = !!(j && j.connected);
    badge.className = 'stt-b ' + (conn ? 'on' : 'off');
    badge.textContent = conn ? 'وصل' : 'قطع';
    $('tgb-state').textContent = conn ? 'وصل است' : 'متصل نیست';
    $('tgb-user').textContent = (j && j.bot && j.bot.username) ? '@' + j.bot.username : '—';
    $('tgb-admin').textContent = (j && j.admin) ? String(j.admin) : '—';
    $('tgb-hook').textContent = (j && j.webhook) ? 'فعال ✓' : '—';
  }
  function loadBot() {
    api('GET', '/api/tgbot', null, function (j, s) { if (s === 200) renderBot(j); });
  }
  if ($('tgbot-eye')) bindEye('tgbot-eye', 'tgbot-token');
  /* پاک‌سازی توکن در سمت کلاینت (هماهنگ با سرور): ارقام فارسی/عربی → لاتین، حذف نویسه‌های مخفی و فاصله‌ها */
  function normBotTokenClient(v) {
    var s = String(v == null ? '' : v);
    s = s.replace(/[\\u200B-\\u200F\\u202A-\\u202E\\u2060-\\u2064\\u2066-\\u206F\\uFEFF\\u00AD]/g, '');
    s = s.replace(/[\\u06F0-\\u06F9]/g, function (d) { return String.fromCharCode(d.charCodeAt(0) - 0x06F0 + 48); });
    s = s.replace(/[\\u0660-\\u0669]/g, function (d) { return String.fromCharCode(d.charCodeAt(0) - 0x0660 + 48); });
    s = s.replace(/\\uFF1A/g, ':');
    return s.replace(/[\\s\\u00A0\\u2007\\u202F]+/g, '');
  }
  if ($('btn-tgbot-connect')) $('btn-tgbot-connect').onclick = function () {
    $('tgbot-err').textContent = '';
    var tok = normBotTokenClient($('tgbot-token').value);
    if (!tok) { $('tgbot-err').textContent = 'توکن ربات را از @BotFather بگیرید و اینجا بگذارید'; return; }
    var btn = this;
    btn.disabled = true;
    btn.innerHTML = ic('refresh').replace('class="icn"', 'class="icn spin"') + 'در حال اتصال…';
    api('POST', '/api/tgbot', { token: tok }, function (j, s) {
      btn.disabled = false;
      btn.innerHTML = ic('zap') + 'اتصال ربات';
      if (s === 200) { $('tgbot-token').value = ''; toast('ربات وصل شد — در تلگرام /start بزنید'); renderBot(j); }
      else $('tgbot-err').textContent = (j && j.error) || 'خطا در اتصال';
    });
  };
  if ($('btn-tgbot-disconnect')) $('btn-tgbot-disconnect').onclick = function () {
    api('POST', '/api/tgbot', { action: 'disconnect' }, function (j, s) {
      if (s === 200) { toast('ربات قطع شد'); renderBot({ connected: false }); }
    });
  };
  if ($('btn-tgbot-resetadmin')) $('btn-tgbot-resetadmin').onclick = function () {
    api('POST', '/api/tgbot', { action: 'reset-admin' }, function (j, s) {
      if (s === 200) { toast('ادمین ریست شد — اولین پیام بعدی، ادمین جدید می‌شود'); renderBot({ connected: true, admin: 0, bot: null, webhook: '' }); loadBot(); }
    });
  };

  /* ---------- ریپل کلیک روی همه دکمه‌ها ---------- */
  function initRipple() {
    document.addEventListener('pointerdown', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('.btn, .pkopt, .cp, .tsw, .nav button') : null;
      if (!b) return;
      try {
        var r = b.getBoundingClientRect();
        var s = document.createElement('span');
        s.className = 'ripple';
        var d = Math.max(r.width, r.height);
        s.style.width = s.style.height = d + 'px';
        s.style.left = (e.clientX - r.left - d / 2) + 'px';
        s.style.top = (e.clientY - r.top - d / 2) + 'px';
        b.appendChild(s);
        setTimeout(function () { s.remove(); }, 700);
      } catch (err) {}
    }, { passive: true });
  }

  /* ---------- تازه‌سازی خودکار تعداد متصلین (هر ۱۵ ثانیه) ---------- */
  setInterval(function () {
    if (!S.session || document.hidden) return;
    loadUsers();
  }, 15000);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && S.session) loadUsers();
  });


  /* ---------- اسکنر آی‌پی تمیز کلادفلر — اجرا با اینترنت خود ادمین (سمت مرورگر) ---------- */
  (function () {
    try {
      var CF_R = ['173.245.48.0/20', '103.21.244.0/22', '103.22.200.0/22', '103.31.4.0/22', '141.101.64.0/18', '108.162.192.0/18', '190.93.240.0/20', '188.114.96.0/20', '197.234.240.0/22', '198.41.128.0/17', '162.158.0.0/15', '104.16.0.0/13', '104.24.0.0/14', '172.64.0.0/13', '131.0.72.0/22'];
      var NL = String.fromCharCode(10);
      var TO = 2500, POOL = 64;
      var RES = [], BUSY = false, STOP = false;
      function i2n(ip) {
        var p = ip.split('.'); if (p.length !== 4) return NaN;
        var n = 0;
        for (var i = 0; i < 4; i++) { var v = parseInt(p[i], 10); if (isNaN(v) || v < 0 || v > 255) return NaN; n = n * 256 + v; }
        return n;
      }
      function n2ip(n) {
        return [Math.floor(n / 16777216) % 256, Math.floor(n / 65536) % 256, Math.floor(n / 256) % 256, n % 256].join('.');
      }
      function sizeOf(cidr) {
        var p = String(cidr).split('/');
        if (p.length !== 2) return 0;
        var base = i2n(p[0].trim()), bits = parseInt(p[1], 10);
        if (isNaN(base) || !(bits >= 8 && bits <= 32)) return 0;
        return Math.pow(2, 32 - bits);
      }
      function pickFrom(cidr) {
        var p = cidr.split('/');
        var base = i2n(p[0].trim()), bits = parseInt(p[1], 10);
        if (isNaN(base) || !(bits >= 8 && bits <= 32)) return null;
        var size = Math.pow(2, 32 - bits);
        return n2ip((base + Math.floor(Math.random() * size)) % 4294967296);
      }
      function buildRangeCandidates() {
        var mode = $('scan-mode').value, total = getCandidateCount();
        var out = [], seen = {};
        if (mode === 'custom') {
          var ri = ($('scan-ranges').value || '').trim();
          if (!ri) return { err: 'رنج دلخواه خالی است' };
          var cidrs = ri.split(',').map(function (x) { return x.trim(); }).filter(Boolean);
          for (var i = 0; i < cidrs.length; i++) {
            var p = cidrs[i].split('/');
            if (p.length !== 2 || isNaN(i2n(p[0])) || !(parseInt(p[1], 10) >= 8 && parseInt(p[1], 10) <= 32)) return { err: 'فرمت رنج درست نیست — مثال: 104.16.0.0/24' };
          }
          var per = Math.max(1, Math.floor(total / cidrs.length));
          for (var c = 0; c < cidrs.length && out.length < total; c++) {
            for (var k = 0; k < per && out.length < total; k++) {
              var ip = pickFrom(cidrs[c]);
              if (ip && !seen[ip]) { seen[ip] = 1; out.push(ip); }
            }
          }
        } else if (mode === 'random') {
          for (var i2 = 0; i2 < total; i2++) {
            var rr = CF_R[Math.floor(Math.random() * CF_R.length)];
            var ip2 = pickFrom(rr);
            if (ip2 && !seen[ip2]) { seen[ip2] = 1; out.push(ip2); }
          }
        } else {
          var chosen = [];
          var cks = document.querySelectorAll('.scan-rk');
          for (var j = 0; j < cks.length; j++) if (cks[j].checked) chosen.push(cks[j].value);
          if (!chosen.length) return { err: 'حداقل یک رنج از لیست را انتخاب کن' };
          var per2 = Math.max(1, Math.floor(total / chosen.length));
          for (var c2 = 0; c2 < chosen.length && out.length < total; c2++) {
            for (var k2 = 0; k2 < per2 && out.length < total; k2++) {
              var ip3 = pickFrom(chosen[c2]);
              if (ip3 && !seen[ip3]) { seen[ip3] = 1; out.push(ip3); }
            }
          }
        }
        return { ips: out };
      }
      var PORT = 443, SHOW = 50, TWO = false, SCAN_RSRC = '', SCFG = 'god-scan';
      var SC_C = { 'list': 1, 'custom': 1, 'random': 1, 'ready': 1 };
      /* ---------- آی‌پی‌های آماده: آی‌پی‌های دلخواه پنل، دسته‌های اپراتور، یا لیست خود ادمین ---------- */
      function readyCats() { try { return (typeof IPC !== 'undefined' && IPC && IPC.cats) ? IPC.cats : []; } catch (e) { return []; } }
      function readyCus() {
        try { return ((edAddr && edAddr.get) ? edAddr.get() : ((S.session && S.session.settings && S.session.settings.addresses) || [])).slice(); } catch (e) { return []; }
      }
      function scEsc(s) { return String(s == null ? '' : s).split('&').join('&amp;').split('<').join('&lt;').split('>').join('&gt;').split('"').join('&quot;'); }
      function fillReady() {
        var sel = $('scan-rsrc'); if (!sel) return;
        var cur = sel.value || SCAN_RSRC || 'cus';
        var all = {}, nAll = 0;
        var cnt = function (arr) { (arr || []).forEach(function (x) { x = String(x || '').trim(); if (x && !all[x]) { all[x] = 1; nAll++; } }); };
        var cus = readyCus(); cnt(cus);
        var h = '<option value="cus">آی‌پی‌های دلخواه پنل (' + cus.length + ')</option>';
        readyCats().forEach(function (c) {
          cnt(c.ips);
          h += '<option value="cat:' + scEsc(c.id) + '">دستهٔ ' + scEsc(c.name) + ' (' + ((c.ips || []).length) + ')</option>';
        });
        h += '<option value="all">همهٔ آی‌پی‌های ذخیره‌شده در پنل (' + nAll + ')</option>';
        h += '<option value="paste">لیست خودم — چسباندن آی‌پی‌ها</option>';
        sel.innerHTML = h;
        sel.value = cur; if (sel.selectedIndex < 0) sel.value = 'cus';
        $('scan-ipl').style.display = sel.value === 'paste' ? '' : 'none';
      }
      function readyIps() {
        var v = $('scan-rsrc').value, out = [], seen = {};
        var add = function (x) {
          x = String(x || '').trim();
          if (x && x.indexOf('/') < 0 && x.indexOf(' ') < 0 && !seen[x]) { seen[x] = 1; out.push(x); }
        };
        if (v === 'paste') {
          var t = $('scan-ipl').value || '';
          [String.fromCharCode(13), String.fromCharCode(9), NL, ' ', ';'].forEach(function (ch) { t = t.split(ch).join(','); });
          t.split(',').forEach(add);
        } else if (v === 'cus') readyCus().forEach(add);
        else if (v === 'all') { readyCus().forEach(add); readyCats().forEach(function (c) { (c.ips || []).forEach(add); }); }
        else if (v.indexOf('cat:') === 0) { var id = v.slice(4); readyCats().forEach(function (c) { if (c.id === id) (c.ips || []).forEach(add); }); }
        return out;
      }
      function buildCandidates() {
        if ($('scan-mode').value === 'ready') {
          var r = readyIps();
          if (!r.length) return { err: $('scan-rsrc').value === 'paste' ? 'لیست خالی است — هر خط یک آی‌پی بنویس' : 'این منبع آی‌پی ندارد' };
          return { ips: r.slice(0, 50000) };
        }
        return buildRangeCandidates();
      }
      function getCandidateCount() {
        var v = $('scan-n').value;
        if (v === 'custom') {
          var c = parseInt($('scan-nc').value, 10) || 0;
          return Math.max(1, Math.min(50000, c));
        }
        return parseInt(v, 10) || 500;
      }
      function syncMode() {
        var m = $('scan-mode').value;
        $('scan-rlist').style.display = m === 'list' && $('btn-scan-rf').textContent.indexOf('بستن') === 0 ? '' : 'none';
        if (m !== 'list') $('btn-scan-rf').textContent = 'بازکردن فهرست رنج‌ها';
        $('btn-scan-rf').style.display = m === 'list' ? '' : 'none';
        $('scan-wcustom').style.display = m === 'custom' ? '' : 'none';
        $('scan-wrandom').style.display = m === 'random' ? '' : 'none';
        $('scan-wready').style.display = m === 'ready' ? '' : 'none';
        $('scan-wn').style.display = m === 'ready' ? 'none' : 'flex';
        $('scan-nc').style.display = $('scan-n').value === 'custom' ? '' : 'none';
        if (m === 'ready') fillReady();
      }
      function scanSave() {
        try {
          localStorage.setItem(SCFG, JSON.stringify({ mode: $('scan-mode').value, n: $('scan-n').value, nc: $('scan-nc').value, port: $('scan-port').value,
            to: $('scan-to').value, pool: $('scan-pool').value, two: $('scan-2x').checked ? 1 : 0, rsrc: $('scan-rsrc').value || SCAN_RSRC }));
        } catch (e) {}
      }
      function scanRestore() {
        try {
          var o = JSON.parse(localStorage.getItem(SCFG) || 'null'); if (!o) return;
          [['scan-mode', 'mode'], ['scan-n', 'n'], ['scan-port', 'port'], ['scan-to', 'to'], ['scan-pool', 'pool']].forEach(function (p) {
            var el = $(p[0]), v = o[p[1]];
            if (v == null || v === '') return;
            var old = el.value; el.value = v; if (el.selectedIndex < 0) el.value = old;
          });
          if (o.nc) $('scan-nc').value = o.nc;
          $('scan-2x').checked = !!o.two;
          SCAN_RSRC = o.rsrc || '';
        } catch (e) {}
      }
      function renderRangeList() {
        var box = $('scan-rlist'); if (!box) return;
        var html = '<label style="display:flex;align-items:center;gap:8px;margin-bottom:9px"><input type="checkbox" id="scan-rall" checked><span class="mut">همهٔ رنج‌های رسمی کلادفلر</span></label>';
        for (var i = 0; i < CF_R.length; i++) {
          var cid = CF_R[i];
          var sz = sizeOf(cid);
          var sztxt = sz >= 1048576 ? Math.round(sz / 1048576) + 'M آدرس' : Math.round(sz / 1024) + 'K آدرس';
          html += '<label style="display:flex;align-items:center;gap:8px;padding:3px 2px;cursor:pointer"><input type="checkbox" class="scan-rk" value="' + cid + '" checked><span dir="ltr" style="font-size:12.5px">' + cid + '</span><span dir="ltr" class="mut" style="font-size:11px">' + sztxt + '</span></label>';
        }
        box.innerHTML = html;
        $('scan-rall').onchange = function () {
          var cks = document.querySelectorAll('.scan-rk');
          for (var i = 0; i < cks.length; i++) cks[i].checked = this.checked;
        };
      }
      /* تست یک آی‌پی: خطای TLS سریع = رسیدن به لبهٔ کلادفلر. بعد از تایم‌اوت، درخواست واقعاً لغو می‌شود
         تا درخواست‌های نیمه‌باز در مرورگر جمع نشوند (علت نتایج الکی بعد از حدود هزار آی‌پی) */
      function testIp(ip, to) {
        to = to || TO;
        var t0 = performance.now();
        return new Promise(function (res) {
          var fin = false, ctl = null;
          try { ctl = new AbortController(); } catch (e) { ctl = null; }
          var tm = setTimeout(function () {
            if (fin) return;
            fin = true;
            try { if (ctl) ctl.abort(); } catch (e) {}
            res({ ip: ip, alive: false, ms: to });
          }, to);
          var opts = { mode: 'no-cors', cache: 'no-store', credentials: 'omit', referrerPolicy: 'no-referrer' };
          if (ctl) opts.signal = ctl.signal;
          var end = function () {
            if (fin) return;
            fin = true;
            clearTimeout(tm);
            var ms = Math.round(performance.now() - t0);
            res({ ip: ip, alive: ms < to - 100, ms: Math.max(1, ms) });
          };
          try { fetch('https://' + ip + (PORT === 443 ? '' : ':' + PORT) + '/cdn-cgi/trace', opts).then(end, end); } catch (e) { end(); }
        });
      }
      function sleepMs(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
      function runPool(items, limit, fn, one) {
        return new Promise(function (done) {
          var idx = 0, act = 0;
          function nxt() {
            while (act < limit && idx < items.length) {
              var it = items[idx++]; act++;
              fn(it).then(function (r) { act--; one(r); nxt(); }, function () { act--; nxt(); });
            }
            if (!act && idx >= items.length) done();
          }
          nxt();
        });
      }
      /* مرحلهٔ دوم (اختیاری): بهترین‌های دور اول با هم‌زمانی کم، دو بار دیگر تست می‌شوند */
      function confirmPass(budget, want, onStep) {
        var cand = RES.filter(function (r) { return r.alive; }).sort(function (a, b) { return a.ms - b.ms; }).slice(0, 1000);
        var ok = 0, chk = 0, dl = Date.now() + budget;
        RES.forEach(function (r) { r.ok = false; });
        return runPool(cand, 12, function (r) {
          if (STOP || ok >= want || Date.now() > dl) return Promise.resolve(null);
          return testIp(r.ip).then(function (a) {
            if (!a.alive || STOP) return { r: r, ok: false };
            return sleepMs(120).then(function () { return testIp(r.ip); }).then(function (b) {
              return { r: r, ok: b.alive, ms: Math.round((a.ms + b.ms) / 2) };
            });
          });
        }, function (x) {
          chk++;
          if (x && x.ok) { x.r.ok = true; x.r.ms0 = x.r.ms; x.r.ms = Math.max(1, x.ms); ok++; }
          onStep(chk, cand.length, ok);
        }).then(function () { return { checked: chk, total: cand.length, ok: ok }; });
      }
      function foundAll() {
        return RES.filter(function (r) { return TWO ? r.ok : r.alive; }).sort(function (a, b) { return a.ms - b.ms; });
      }
      function goodList() { return foundAll().slice(0, SHOW); }
      function render() {
        var box = $('scan-res'); if (!box) return;
        var good = goodList(), html = '';
        for (var i = 0; i < good.length; i++) {
          var r = good[i], col = r.ms < 150 ? '#16a36a' : (r.ms < 400 ? '#c48a00' : '#d64545');
          html += '<label style="display:flex;align-items:center;gap:8px;padding:4px 2px;border-bottom:1px solid var(--line);cursor:pointer"><input type="checkbox" class="scan-ck" value="' + scEsc(r.ip) + '" checked style="width:17px;height:17px;flex:none;margin:0"><span dir="ltr" style="font-size:12.5px">' + scEsc(r.ip) + '</span><span dir="ltr" style="margin-inline-start:auto;font-size:12px;font-weight:700;color:' + col + '">' + r.ms + 'ms</span></label>';
        }
        box.innerHTML = html || '<div class="mut">آی‌پی پاسخگویی پیدا نشد — رنج یا پورت دیگری را امتحان کن</div>';
      }
      function selIps() {
        var out = [], cks = document.querySelectorAll('.scan-ck');
        for (var i = 0; i < cks.length; i++) if (cks[i].checked) out.push(cks[i].value);
        return out;
      }
      function toastSafe(m) { try { toast(m); } catch (e) { try { $('scan-msg').textContent = m; } catch (e2) {} } }
      function setAllChecks(v) {
        var cks = document.querySelectorAll('.scan-ck');
        for (var i = 0; i < cks.length; i++) cks[i].checked = v;
      }
      /* اجرای اسکن — یک‌مرحله‌ای (پیش‌فرض) یا دومرحله‌ای با تیک «تأیید دومرحله‌ای» */
      function runScan(ips, two, kind) {
        BUSY = true; STOP = false; RES = []; TWO = !!two;
        TO = +$('scan-to').value || 2500; POOL = +$('scan-pool').value || 32; PORT = +$('scan-port').value || 443;
        $('btn-scan-start').disabled = true;
        $('btn-scan-again').disabled = true;
        $('btn-scan-stop').style.display = '';
        $('scan-barw').style.display = '';
        $('scan-msg').textContent = '';
        $('scan-res').innerHTML = '';
        $('scan-head').textContent = '';
        $('scan-selbar').style.display = 'none';
        $('btn-scan-add').style.display = 'none';
        $('btn-scan-copy').style.display = 'none';
        $('btn-scan-again').style.display = 'none';
        var t0 = Date.now();
        var held = [], RQ = {}, PAUSE = 0, Q = ips.slice();
        var pre = kind === 'again' ? 'اسکن دوباره: ' : '';
        var head = function () {
          var alive = 0; for (var i = 0; i < RES.length; i++) if (RES[i].alive) alive++;
          var doneN = Math.min(ips.length, RES.length + held.length);
          $('scan-bar').style.width = Math.round(doneN * 100 / ips.length) + '%';
          $('scan-head').textContent = pre + 'اسکن ' + doneN + ' از ' + ips.length + ' — پاسخگو: ' + alive + (PAUSE > Date.now() ? ' — مکث کوتاه برای سبک شدن مرورگر…' : '');
        };
        var flush = function () { for (var i = 0; i < held.length; i++) RES.push(held[i]); held = []; };
        runPool(Q, POOL, function (ip) {
          if (STOP) return Promise.resolve({ ip: ip, alive: false, skip: true });
          var w = PAUSE - Date.now();
          return (w > 0 ? sleepMs(w) : Promise.resolve()).then(function () {
            return STOP ? { ip: ip, alive: false, skip: true } : testIp(ip);
          });
        }, function (r) {
          if (r.skip) return;
          /* محافظ: رگباری از پاسخ‌های «فوری» یعنی مرورگر درخواست را رد کرده، نه اینکه آی‌پی خوب است.
             مکث کوتاه و تست دوبارهٔ همان آی‌پی‌ها (هر آی‌پی فقط یک بار). پاسخ‌های فوریِ آرام بعد از ۳ ثانیه پذیرفته می‌شوند */
          var now = Date.now();
          while (held.length && now - held[0].t > 3000) RES.push(held.shift());
          if (r.alive && r.ms < 15 && !RQ[r.ip]) {
            r.t = now;
            held.push(r);
            if (held.length >= 16) {
              PAUSE = now + 2500;
              for (var i = 0; i < held.length; i++) { RQ[held[i].ip] = 1; Q.push(held[i].ip); }
              held = [];
            }
          } else {
            RES.push(r);
          }
          head();
        }).then(function () {
          flush();
          var alive1 = 0; for (var i = 0; i < RES.length; i++) if (RES[i].alive) alive1++;
          var stopped = STOP;
          STOP = false;
          if (!TWO) return { alive1: alive1, cf: null };
          $('scan-bar').style.width = '0%';
          return confirmPass(stopped ? 30000 : 90000, stopped ? 20 : SHOW, function (c, n, ok) {
            $('scan-bar').style.width = Math.round(c * 100 / Math.max(1, n)) + '%';
            $('scan-head').textContent = 'مرحلهٔ دوم — تأیید با دو تست دوباره: ' + c + ' از ' + n + ' — تأییدشده: ' + ok;
          }).then(function (cf) { return { alive1: alive1, cf: cf }; });
        }).then(function (o) {
          BUSY = false;
          $('btn-scan-start').disabled = false;
          $('btn-scan-again').disabled = false;
          $('btn-scan-stop').style.display = 'none';
          $('scan-bar').style.width = '100%';
          render();
          var n = foundAll().length;
          var secs = Math.round((Date.now() - t0) / 100) / 10;
          $('scan-head').textContent = pre + 'اسکن‌شده: ' + RES.length + ' — پاسخگو: ' + o.alive1 + (o.cf ? ' — تأییدشده در مرحلهٔ دوم: ' + o.cf.ok : '');
          $('scan-msg').textContent = 'تمام شد در ' + secs + ' ثانیه — ' + (n ? n + ' آی‌پی ' + (o.cf ? 'با دو تست دوباره تأیید شد' : 'پاسخ داد') + ' (پورت ' + PORT + ')' + (n > SHOW ? '؛ ' + SHOW + ' تای سریع‌تر نمایش داده می‌شود' : '') : 'هیچ آی‌پی‌ای پیدا نشد — رنج یا پورت دیگری را امتحان کن');
          if (n) {
            $('btn-scan-add').style.display = ''; $('btn-scan-copy').style.display = ''; $('scan-selbar').style.display = 'flex';
            $('btn-scan-again').style.display = '';
          }
        });
      }
      $('btn-scan-selall').onclick = function () { setAllChecks(true); };
      $('btn-scan-selnone').onclick = function () { setAllChecks(false); };
      $('btn-scan-selinv').onclick = function () {
        var cks = document.querySelectorAll('.scan-ck');
        for (var i = 0; i < cks.length; i++) cks[i].checked = !cks[i].checked;
      };
      $('btn-scan-rf').onclick = function () {
        var b = $('scan-rlist');
        var open = b.style.display === 'none';
        b.style.display = open ? '' : 'none';
        this.textContent = open ? 'بستن فهرست رنج‌ها' : 'بازکردن فهرست رنج‌ها';
      };
      $('scan-mode').onchange = function () { syncMode(); scanSave(); };
      $('scan-n').onchange = function () { syncMode(); scanSave(); };
      $('scan-rsrc').onchange = function () { $('scan-ipl').style.display = this.value === 'paste' ? '' : 'none'; SCAN_RSRC = this.value; scanSave(); };
      ['scan-nc', 'scan-port', 'scan-to', 'scan-pool', 'scan-2x'].forEach(function (id) { $(id).addEventListener('change', scanSave); });
      try {
        var _stab = document.querySelector('#ipt-tabs [data-ipt="scan"]');
        if (_stab) _stab.addEventListener('click', function () { if ($('scan-mode').value === 'ready' && !BUSY) fillReady(); });
      } catch (e) {}
      $('btn-scan-start').onclick = function () {
        if (BUSY) return;
        if ($('scan-mode').value === 'ready') fillReady();
        var cand = buildCandidates();
        if (cand.err) { $('scan-msg').textContent = cand.err; return; }
        if (!cand.ips.length) { $('scan-msg').textContent = 'کاندیدی ساخته نشد'; return; }
        scanSave();
        runScan(cand.ips, $('scan-2x').checked, 'scan');
      };
      $('btn-scan-again').onclick = function () {
        if (BUSY) return;
        var ips = foundAll().map(function (r) { return r.ip; }).slice(0, 1000);
        if (!ips.length) { toastSafe('چیزی برای اسکن دوباره نیست'); return; }
        runScan(ips, false, 'again');
      };
      $('btn-scan-stop').onclick = function () { STOP = true; toastSafe(TWO ? 'در حال توقف… (بهترین نتایج سریع تأیید می‌شوند)' : 'در حال توقف…'); };
      scanRestore();
      $('btn-scan-add').onclick = function () {
        var sel = selIps();
        if (!sel.length) { toastSafe('چیزی انتخاب نشده'); return; }
        var cur = (edAddr && edAddr.get ? edAddr.get() : ((S.session && S.session.settings && S.session.settings.addresses) || []));
        var merged = cur.slice(), added = 0;
        for (var i = 0; i < sel.length; i++) if (merged.indexOf(sel[i]) < 0) { merged.push(sel[i]); added++; }
        var over = '';
        if (merged.length > 30) { merged = merged.slice(0, 30); over = ' — سقف ۳۰، موارد اضافی حذف شدند'; }
        /* مسیر رسمی پنل: ادیتور آی‌پی‌های دلخواه + دکمهٔ ذخیرهٔ همان بخش (POST /api/settings {addresses} + سینک نودها) */
        edAddr.set(merged);
        $('btn-save-addresses').click();
        $('scan-msg').textContent = added + ' آی‌پی به آی‌پی‌های دلخواه اضافه شد' + over;
        render();
      };
      $('btn-scan-copy').onclick = function () {
        var sel = selIps();
        if (!sel.length) { toastSafe('چیزی انتخاب نشده'); return; }
        var txt = sel.join(NL);
        function fb() {
          var ta = document.createElement('textarea'); ta.value = txt;
          document.body.appendChild(ta); ta.select();
          try { document.execCommand('copy'); toastSafe(sel.length + ' آی‌پی کپی شد'); } catch (e) {}
          document.body.removeChild(ta);
        }
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { toastSafe(sel.length + ' آی‌پی کپی شد'); }, fb);
        else fb();
      };
      renderRangeList();
      syncMode();
    } catch (e) {}
  })();
  initRipple();
  tickClock();
  boot();
})();</script>
<script id="god-js">
(function(){var of=window.fetch;window.fetch=function(u,o){try{if(String(u)==="/api/login"&&o&&typeof o.body==="string"){var j=JSON.parse(o.body),e=document.getElementById("login-user");j.user=e?e.value.trim():"";o=Object.assign({},o,{body:JSON.stringify(j)});}}catch(x){}return of.call(this,u,o);};function $(i){return document.getElementById(i);}var lu=$("login-user");if(lu)lu.addEventListener("keydown",function(e){if(e.key==="Enter"){var p=$("login-pass");if(p)p.focus();}});var bu=$("btn-set-user");if(bu)bu.onclick=function(){var m=$("set-user-msg"),v=($("set-newuser").value||"").trim();m.textContent="";fetch("/_my/api/user",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({name:v})}).then(function(r){return r.json();}).then(function(j){m.textContent=j.ok?"نام کاربری تغییر کرد ✓":(j.error||"خطا");if(j.ok)$("set-newuser").value="";}).catch(function(){m.textContent="خطای شبکه";});};})();
(function(){
  function $(i){return document.getElementById(i);}
  function fa(n){try{return Number(n).toLocaleString('fa-IR');}catch(e){return String(n);}}
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function post(p,b){return fetch(p,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b||{})}).then(function(r){return r.json().then(function(j){return {s:r.status,j:j};});});}
  function go(sec){var n=document.querySelector('.nav button[data-sec="'+sec+'"]'); if(n) n.click();}


  /* کارت‌های باز و بسته شونده در صفحات طولانی */
  (function(){
    var st={}; try{st=JSON.parse(localStorage.getItem('god-acc')||'{}');}catch(e){}
    function save(){try{localStorage.setItem('god-acc',JSON.stringify(st));}catch(e){}}
    ['settings','tools'].forEach(function(name){
      var sc=$('sec-'+name); if(!sc) return;
      var cards=[].filter.call(sc.querySelectorAll('.panel-card'),function(c){return c.firstElementChild&&c.firstElementChild.tagName==='H2';});
      cards.forEach(function(c,i){
        var h=c.firstElementChild, body=document.createElement('div'); body.className='acc-body';
        while(h.nextSibling) body.appendChild(h.nextSibling);
        c.appendChild(body); c.classList.add('acc');
        var key=name+':'+(h.textContent||'').trim().slice(0,30);
        if(st[key]===undefined) st[key]=(i===0);
        c.classList.toggle('open',!!st[key]);
        h.addEventListener('click',function(){var o=c.classList.toggle('open'); st[key]=o; save();});
      });
    });
  })();

  /* پشتیبان‌گیری و بازیابی JSON */
  function backup(out){
    out.textContent='در حال ساخت بکاپ…';
    post('/_my/api/backup',{}).then(function(r){
      var j=r.j||{};
      if(j.data){
        try{
          var a=document.createElement('a');
          a.href=URL.createObjectURL(new Blob([j.data],{type:'application/json'}));
          a.download='god-backup-'+new Date().toISOString().slice(0,10)+'.json';
          document.body.appendChild(a); a.click(); setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},800);
        }catch(e){}
      }
      out.textContent=j.message||j.error||'انجام شد';
    }).catch(function(){out.textContent='خطای شبکه';});
  }


  /* مدیریت نودها (چند ورکر) */
  var NODES=[], NUSERS=[];
  function nodeOpts(sel){return '<option value="">پنل اصلی</option>'+NODES.map(function(n){return '<option value="'+esc(n.id)+'"'+(sel===n.id?' selected':'')+'>'+esc(n.name)+' — '+esc(n.host)+'</option>';}).join('');}
  var STATS={};
  function fb(b){b=Number(b)||0; if(b<1024) return fa(b)+' بایت'; var u=['کیلوبایت','مگابایت','گیگابایت','ترابایت'],i=-1; do{b/=1024;i++;}while(b>=1024&&i<3); return fa(Math.round(b*100)/100)+' '+u[i];}
  /* fix-13h: qcls/qtxt محلی — qCls/qTxt در IIFE داشبورد تعریف شده و اینجا در دسترس نیست */
  function qcls(p){return p>=85?'bad':(p>=60?'warn':'ok');}
  function qtxt(c){return c==='bad'?'کم مانده':(c==='warn'?'مصرف متوسط':'آزاد');}
  function fbn(n){n=+n||0;var u=['B','KB','MB','GB','TB','PB'],i=0;while(Math.abs(n)>=1024&&i<u.length-1){n/=1024;i++;}return (i===0?n:n.toFixed(2))+' '+u[i];}
  function ndItem(qn, used, lim, icn, sub, fmt){
    var fmtv = fmt || fa; /* fix-13m: فرمتر اختیاری — بایت‌ها با fb (KB/MB/GB) */
    var pct = lim>0 ? Math.min(100, Math.round((used||0)*100/lim)) : 0;
    var c = qcls(pct);
    return '<div class="qitem"><div class="qh"><svg class="icn"><use href="#i-'+icn+'"/></svg><span class="qn">'+qn+'</span></div><div class="qv">'+fmtv(used||0)+' / '+fmtv(lim)+'</div><div class="qbar"><i class="'+c+'" style="width:'+(pct>0?Math.max(2.5,pct):0)+'%"></i></div><div class="qfoot"><span class="qst '+c+'">'+qtxt(c)+'</span><span class="qpct '+c+'">'+fa(pct)+'٪</span></div><div class="qsub">'+sub+'</div></div>';
  }
  function ndCard(n, st){
    st = st || {};
    var ks = st.kvstats || {}, d1 = st.d1stats || {}, t7 = (d1 && d1.today) || {}, by = st.bytes || {};
    var it = '';
    it += ndItem('درخواست‌های امروز', st.requests||0, 100000, 'gauge', 'سقف پلن رایگان: ۱۰۰٬۰۰۰ درخواست در روز.');
    if (st.kvstats) {
      it += ndItem('حجم مصرفی KV', ks.kvBytes||0, 1073741824, 'db', 'حجم واقعی مقادیر ذخیره‌شده — سقف مجاز پلن: ۱ گیگابایت.', fbn);
      it += ndItem('نوشتن KV امروز', ks.writes||0, 1000, 'edit', 'فقط نوشتنِ واقعی KV — داده‌های مصرف به D1 منتقل شده‌اند.');
      it += ndItem('خواندن KV امروز', ks.reads||0, 100000, 'eye', 'فقط خواندنِ واقعی KV از مقادیر ذخیره‌شده.');
    }
    if (d1 && d1.ok) {
      it += ndItem('نوشتن D1 امروز', t7.rowsWritten||0, d1.writeLimit||100000, 'db', 'سقف: ۱۰۰٬۰۰۰ ردیف در روز.');
      it += ndItem('خواندن D1 امروز', t7.rowsRead||0, d1.readLimit||5000000, 'eye', 'سقف: ۵٬۰۰۰٬۰۰۰ ردیف در روز — حجم تجمعی: '+fbn(d1.totalUp||0)+' ↑ · '+fbn(d1.totalDown||0)+' ↓');
    } else if (d1 && !d1.ok) {
      it += '<div class="qitem"><div class="qh"><svg class="icn"><use href="#i-db"/></svg><span class="qn">D1</span></div><div class="qv"><span class="stt bad">🔴 قطع — مترینگ روی KV</span></div></div>';
    }
    if (!st.kvstats && !(d1 && d1.ok)) it += '<div class="qitem"><div class="qh"><svg class="icn"><use href="#i-db"/></svg><span class="qn">آمار KV/D1</span></div><div class="qv"><span class="mut">پس از اولین همگام‌سازی ظاهر می‌شود</span></div></div>';
    var sum = '<div class="gq-row"><span class="gq-name">امروز</span><span>'+fa(st.requests||0)+' درخواست · '+fbn(by.today||0)+'</span></div>';
    sum += '<div class="gq-row"><span class="gq-name">مجموع حجم کاربران</span><span>'+fbn(by.total||0)+'</span></div>';
    var chip = st.at ? '<span class="gq-chip" id="nd-st-'+esc(n.id)+'">متصل</span>' : '<span class="gq-chip" id="nd-st-'+esc(n.id)+'">—</span>';
    return '<div class="panel-card" style="margin-top:14px"><h2><span class="hic"><svg class="icn"><use href="#i-gauge"/></svg></span>'+esc(n.name)+' — جدول آمار <span class="ln"></span>'+chip+'</h2><div class="qgrid">'+it+'</div>'+sum+'<div class="gq-empty" style="font-size:11px">آخرین همگام‌سازی: '+(st.at?esc(new Date(st.at).toLocaleString('fa-IR')):'—')+'</div></div>';
  }
  function loadNodes(){
    post('/_my/api/nodes',{action:'list'}).then(function(r){
      if(!r.j||!r.j.nodes) return; NODES=r.j.nodes; NUSERS=r.j.users||[]; STATS=r.j.stats||{};
      var l=$('nd-list'); if(l) l.innerHTML=NODES.length?NODES.map(function(n){return '<div class="tk" style="margin-top:8px"><div class="tk-h"><span>'+esc(n.name)+'</span><div class="tl-link">'+esc(n.host)+'</div></div><div class="row" style="margin-top:6px"><input id="nd-dom-'+esc(n.id)+'" placeholder="دامنه عمومی (اختیاری)" dir="ltr" style="flex:1;min-width:0" value="'+esc(n.domain||'')+'"><button class="btn sm ghost" data-nd-dom="'+esc(n.id)+'">ذخیره</button></div><div class="row"><button class="btn sm danger" data-nd-del="'+esc(n.id)+'">حذف</button></div></div>';}).join(''):'<div class="gq-empty">نودی اضافه نشده است.</div>';
      /* fix-13g: جدول آمار جدا برای هر نود — همان سبک سهمیه‌های کلادفلر */
      var st13=$('nd-stats'); if(st13) st13.innerHTML=!NODES.length?'<div class="gq-empty">نودی اضافه نشده است — بعد از افزودن، جدول آمار همین‌جا نمایش داده می‌شود.</div>':NODES.map(function(n){return ndCard(n, STATS[n.id]);}).join('');
      var u=$('nd-users'); if(u) u.innerHTML=!NODES.length?'<div class="gq-empty">اول یک نود اضافه کن.</div>':NUSERS.map(function(x){return '<div class="gq-row"><span class="gq-name">'+esc(x.name)+'</span><select data-nd-user="'+esc(x.uuid)+'" style="max-width:55%">'+nodeOpts(x.node)+'</select></div>';}).join('');
      var g=$('nu-node-grp'), s=$('nu-node'); if(g&&s){ g.style.display=NODES.length?'':'none'; s.innerHTML=nodeOpts(''); }
      var mv=$('nd-move-node'); if(mv) mv.innerHTML=nodeOpts('');
    }).catch(function(){});
  }
  loadNodes();
  var addNav=document.querySelector('.nav button[data-sec="add"]'); if(addNav) addNav.addEventListener('click',function(){setTimeout(loadNodes,50);});
  var _of=window.fetch;
  window.fetch=function(u,o){
    try{ var us=String(u); if(o&&typeof o.body==='string'&&((us==='/api/users'&&o.method==='POST')||(us.indexOf('/api/users/')===0&&o.method==='PUT'))){ var fb=$(o.method==='POST'?'nu-frag':'ed-frag'); if(fb){ var fj=JSON.parse(o.body); fj.frag=!!fb.checked; o=Object.assign({},o,{body:JSON.stringify(fj)}); } } }catch(e){}
    try{ if(String(u)==='/api/users'&&o&&o.method==='POST'&&typeof o.body==='string'){var s=$('nu-node'); if(s&&s.value){var j=JSON.parse(o.body); j.node=s.value; o=Object.assign({},o,{body:JSON.stringify(j)});}} }catch(e){}
    try{ if(String(u).indexOf('/api/users/')===0&&o&&o.method==='PUT'&&typeof o.body==='string'){var e3=$('ed-node'); if(e3){var j3=JSON.parse(o.body); j3.node=e3.value; o=Object.assign({},o,{body:JSON.stringify(j3)});}} }catch(e){}
    return _of.call(this,u,o);
  };

  /* عنوان صفحه ابزارها */
  var nav=document.querySelector('.nav button[data-sec="tools"]');
  if(nav) nav.addEventListener('click',function(){ setTimeout(function(){var t=$('page-title'); if(t) t.textContent='ابزارها'; loadTools();},0); });
  var navN=document.querySelector('.nav button[data-sec="nodes"]');
  if(navN) navN.addEventListener('click',function(){ setTimeout(loadNodes,0); });

  /* منطق صفحه ابزارها */
  var T=$('sec-tools'); if(!T) return;
  function out(id,t){var e=$(id); if(e) e.textContent=t;}
  function copyBtn(txt,btn){try{navigator.clipboard.writeText(txt);btn.textContent='کپی شد ✓';setTimeout(function(){btn.textContent='کپی';},1400);}catch(e){}}
  function loadBanner(){
    fetch('/_my/banner').then(function(r){return r.json();}).then(function(j){
      var a=j&&j.announce&&j.announce.on?j.announce.text:'', m=j&&j.maint&&j.maint.on?j.maint.text:'';
      var s=[]; if(a) s.push('اعلان فعال: '+a); if(m) s.push('حالت تعمیر فعال: '+m);
      out('tl-an-state', s.length?s.join('\\n'):'اعلان یا حالت تعمیری فعال نیست.');
    }).catch(function(){});
  }
  var _FT=["UCIy","QCEhEh7m/tk=","Rycl","VSN4Fhbr8s/Pvw==","QyU2DRL86g==","VSN4ChLm/t7T","XyE7AQPg","XyE7AQPg6g==","XyE7AQPg6g==","VSN4Dxn8/NjNrbE=","VyE5Bw4=","VyE5Bw77","VyE5Bw77","VSN4Fhbr8s/Pvw==","Amlm","VSN4ChLm/t7T","AmlkVkc=","VSN4Dxn8/NjNrbE=","RygmDhLk9cU=","YyU2DRL86opjZAVJJJz5nWOM3K4oQAaaEFA1WS/4mZr0vMdfEIhhYgNLJbrHn2F6uvFdPX486evGzyQ=","fyE7AQPguXITFHo1c8iOEpvtvdlfN4lhRwRK3teI6eWL1qwBt3AREnw0SdawEGmL5qwuTyOY+PfazD03","eiohAwX++MabFHU2WMut6ux0vc9fN3EV6wdhJqgA6eqLw600Ti+ZEnM0Wtar6O5yS60ATgxhTfrazCAsH2lxuf9cMoZvZgFNIojGog==","VyE5Bw77","XyE7AQPg","XyE7AQPg6g==","XiUtNQfk8N4=","QyU2DRL86g==","VyE5Bw4=","UCIy","Rycl","QCEhEh7m/tk=","Rz0lAw==","VTY0ARrt994=","HBs4H1jp6cOUqq+PmA==","Xy0mEg==","ViB4CBbl/A==","ViB4AAXp/g=="];function _fk(i){var b=atob(_FT[i]),u=new Uint8Array(b.length);for(var j=0;j<b.length;j++)u[j]=b.charCodeAt(j)^((51+j*17)&255);return new TextDecoder().decode(u);}var FRAG={users:{},[_fk(0)]:'',def:''};function fragFill(cfg){try{var s=JSON.parse(cfg)[_fk(2)][0][_fk(1)]||{};var set=function(id,v){var e=$(id);if(e&&document.activeElement!==e)e.value=v||'';};set(_fk(3),s[_fk(4)]);set(_fk(5),s[_fk(6)]||s[_fk(7)]&&s[_fk(8)][0]);set(_fk(9),s[_fk(10)]||s[_fk(11)]&&s[_fk(12)][0]);}catch(e){}}function fragBuild(){var p=($(_fk(13)).value||'').trim()||_fk(14),l=($(_fk(15)).value||'').trim()||_fk(16),iv=($(_fk(17)).value||'').trim();var okR=function(v){return /^\\d+(-\\d+)?$/.test(v);};if(!(p===_fk(18)||okR(p)))return{err:_fk(19)};if(!okR(l))return{err:_fk(20)};if(iv&&!okR(iv))return{err:_fk(21)};var st={[_fk(22)]:iv?[iv]:[],[_fk(23)]:l,[_fk(24)]:[l],[_fk(25)]:'',[_fk(26)]:p};if(iv)st[_fk(27)]=iv;return{[_fk(28)]:JSON.stringify({[_fk(29)]:[{[_fk(30)]:st,[_fk(31)]:_fk(32)}]})};}function loadFrag(cb){post(_fk(33),{action:_fk(34)}).then(function(r){if(r.j&&r.j.ok){FRAG=r.j;fragFill(FRAG.cfg);}if(cb)cb();}).catch(function(){});}function loadTools(){loadBanner();loadNodes();loadFrag();};

  function skin(){var k=document.documentElement.getAttribute('data-skin')||'purple'; ['purple','gold','lux','aurora','persia','pop'].forEach(function(n){var b=$('sk-'+n); if(b)b.classList.toggle('on',k===n);});}
  skin();
  document.addEventListener('change',function(e){
    var s=e.target.closest('select[data-nd-user]'); if(!s) return;
    out('nd-out','در حال اعمال…');
    post('/_my/api/nodes',{action:'assign',uuid:s.getAttribute('data-nd-user'),node:s.value}).then(function(r){
      var bad=[]; var o=r.j.sync||{}; Object.keys(o).forEach(function(n){if(!o[n].ok) bad.push(o[n].error);});
      out('nd-out',r.j.ok?(bad.length?('ذخیره شد ولی همگام‌سازی نشد: '+bad.join(' | ')):'اعمال شد ✓'):(r.j.error||'خطا')); });
  });
  document.addEventListener('click',function(e){
    var b=e.target.closest('button'); if(!b) return;
    var id=b.id;
    if(b.getAttribute('data-nd-dom')){ var di=b.getAttribute('data-nd-dom'), de=$('nd-dom-'+di);
      post('/_my/api/nodes',{action:'setdomain',id:di,domain:de?de.value:''}).then(function(r){
        out('nd-out', r.j&&r.j.ok?('دامنه ذخیره شد ✓ — کانفیگ‌های این نود با «'+(r.j.domain||'دامنه اصلی نود')+'» ساخته می‌شوند'):((r.j&&r.j.error)||'خطا'));
        if(r.j&&r.j.ok) loadNodes(); }); return; }
    if(b.getAttribute('data-nd-del')){ if(!confirm('این نود حذف شود؟ کاربرانش به پنل اصلی برمی‌گردند.')) return;
      post('/_my/api/nodes',{action:'del',id:b.getAttribute('data-nd-del')}).then(function(){loadNodes();}); return; }
    if(id==='nd-add'){
      post('/_my/api/nodes',{action:'add',name:$('nd-name').value,host:$('nd-host').value,secret:$('nd-secret').value}).then(function(r){
        if(r.j.ok){ out('nd-out',r.j.ping?'نود اضافه شد و اتصال برقرار است ✓':'نود اضافه شد ولی اتصال برقرار نشد: '+r.j.pingError); $('nd-name').value='';$('nd-host').value='';$('nd-secret').value=''; loadNodes(); }
        else out('nd-out',r.j.error||'خطا'); }); return; }
    if(id==='fg-save'){ var fb=fragBuild(); if(fb.err){ out('fg-out',fb.err); return; }
      post('/_my/api/frag',{action:'cfg',cfg:fb.cfg}).then(function(r){ out('fg-out',r.j.ok?'ذخیره شد ✓':(r.j.error||'خطا')); if(r.j.ok){ FRAG.cfg=r.j.cfg; } }); return; }
    if(id==='fg-reset'){ post('/_my/api/frag',{action:'cfg',cfg:''}).then(function(r){ out('fg-out',r.j.ok?'به پیش‌فرض برگشت ✓':(r.j.error||'خطا')); if(r.j.ok){ FRAG.cfg=r.j.cfg; ['fg-packets','fg-length','fg-interval'].forEach(function(i){$(i).value='';}); fragFill(r.j.cfg); } }); return; }
    if(id==='nd-move-all'){ var sel=$('nd-move-node'); if(!sel) return;
      var tgt=sel.value?((NODES.filter(function(n){return n.id===sel.value;})[0]||{}).name||'نود'):'پنل اصلی';
      if(!confirm('همه‌ی کاربران به «'+tgt+'» منتقل شوند؟')) return;
      out('nd-out','در حال انتقال…');
      post('/_my/api/nodes',{action:'move_all',node:sel.value}).then(function(r){
        var bad=[]; var o=r.j.sync||{}; Object.keys(o).forEach(function(n){if(!o[n].ok) bad.push(o[n].error);});
        out('nd-out',r.j.ok?(bad.length?('منتقل شد ولی همگام‌سازی ناقص بود: '+bad.join(' | ')):(fa(r.j.moved)+' کاربر به «'+tgt+'» منتقل شد ✓')):(r.j.error||'خطا'));
        if(r.j.ok) loadNodes(); }); return; }
    if(id==='nd-sync'){ out('nd-out','در حال همگام‌سازی…');
      post('/_my/api/nodes',{action:'sync'}).then(function(r){ var bad=[]; ['push','pull'].forEach(function(k){var o=r.j[k]||{}; Object.keys(o).forEach(function(n){if(!o[n].ok) bad.push(o[n].error);});});
        out('nd-out',bad.length?('مشکل: '+bad.join(' | ')):'همگام شد ✓'); loadNodes(); }); return; }
    if(id&&id.indexOf('sk-')===0&&['purple','gold','lux','aurora','persia','pop'].indexOf(id.slice(3))>=0){
      var k=id.slice(3); if(k!=='purple') document.documentElement.setAttribute('data-skin',k); else document.documentElement.removeAttribute('data-skin');
      try{localStorage.setItem('god-skin',k);}catch(x){} skin(); if(window.__luxApply) window.__luxApply(k); return;
    }
    if(id==='tl-kill'){ if(!confirm('همه‌ی کاربران فعال غیرفعال شوند؟')) return;
      post('/_my/api/kill',{action:'on'}).then(function(r){out('tl-kill-out',r.j.ok?(fa(r.j.disabled)+' کاربر غیرفعال شد.'):(r.j.error||'خطا'));}); }
    else if(id==='tl-revive'){
      post('/_my/api/kill',{action:'off'}).then(function(r){out('tl-kill-out',r.j.ok?(fa(r.j.restored)+' کاربر به حالت قبل برگشت.'):(r.j.error||'خطا'));}).catch(function(){out('tl-kill-out','قطع اضطراری فعال نبوده است.');}); }
    else if(id==='tl-an-set'||id==='tl-mt-set'){
      var t=($('tl-text').value||'').trim(); if(!t){out('tl-an-state','متن را بنویسید.');return;}
      post(id==='tl-an-set'?'/_my/api/announce':'/_my/api/maint',{action:'on',text:t}).then(function(){loadBanner();});}
    else if(id==='tl-an-clear'){
      post('/_my/api/announce',{action:'off'}).then(function(){return post('/_my/api/maint',{action:'off'});}).then(function(){$('tl-text').value='';loadBanner();}); }
    else if(id==='tl-backup') backup($('tl-backup-out'));
    else if(id==='tl-restore'){
      var rf=$('tl-restore-file');
      if(!rf||!rf.files||!rf.files.length){out('tl-backup-out','اول فایل بکاپ (.json) را انتخاب کن.');return;}
      if(!confirm('همه‌ی داده‌های فعلی پنل با فایل بکاپ جایگزین شود؟')) return;
      out('tl-backup-out','در حال بازیابی…');
      var rd=new FileReader();
      rd.onload=function(){ post('/_my/api/restore',{data:String(rd.result||'')}).then(function(r){ out('tl-backup-out',r.j&&r.j.ok?(r.j.message||'بازیابی شد ✓'):((r.j&&r.j.error)||'خطا')); if(r.j&&r.j.ok){ loadNodes(); } }).catch(function(){out('tl-backup-out','خطای شبکه');}); };
      rd.readAsText(rf.files[0]); }
    else if(id==='tl-diag'){
      var v=($('tl-sub').value||'').trim(); if(!v){out('tl-diag-out','لینک اشتراک یا توکن را وارد کنید.');return;}
      post('/_my/api/diag',{sub:v}).then(function(r){out('tl-diag-out',r.j.report||r.j.error||'');}); }
  });
})();

(function(){
  function show(j){
    var a=j&&j.announce&&j.announce.on?j.announce.text:'', m=j&&j.maint&&j.maint.on?j.maint.text:'';
    var el=document.getElementById('god-banner-bar'), txt=m||a;
    if(!txt){ if(el) el.remove(); return; }
    if(!el){ el=document.createElement('div'); el.id='god-banner-bar'; document.body.insertBefore(el,document.body.firstChild); }
    el.className=m?'maint':''; el.textContent=(m?'🛠 ':'📣 ')+txt;
  }
  function poll(){ fetch('/_my/banner').then(function(r){return r.json();}).then(show).catch(function(){}); }
  setTimeout(poll,800); setInterval(poll,60000);
})();

</script>
<script>
(function(){
  var R=document.documentElement, cur='', bg=null, ind=null, nav=null, raf=0, mo=null;
  var J='https://cdn.jsdelivr.net/';
  var SK={
    lux:{lat:1,f:['gh/rastikerdar/parastoo-font@v2.0.1/dist/font-face.css','npm/@fontsource/playfair-display@5/600.css','npm/@fontsource/playfair-display@5/700.css']},
    aurora:{lat:1,f:['npm/@fontsource/outfit@5/600.css','npm/@fontsource/outfit@5/800.css']},
    persia:{lat:0,f:['npm/@fontsource/lalezar@5/index.css']},
    pop:{lat:1,f:['npm/@fontsource/space-grotesk@5/700.css']}
  };
  var reduce=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  var FD='۰۱۲۳۴۵۶۷۸۹';
  function fonts(k){
    (SK[k].f||[]).forEach(function(u){
      var h=J+u; if(document.querySelector('link[href="'+h+'"]')) return;
      var l=document.createElement('link'); l.rel='stylesheet'; l.href=h; document.head.appendChild(l);
    });
  }
  function onMove(e){
    if(raf||!bg) return;
    raf=requestAnimationFrame(function(){ raf=0; if(!bg) return;
      bg.style.setProperty('--px',((e.clientX/innerWidth)-0.5).toFixed(3));
      bg.style.setProperty('--py',((e.clientY/innerHeight)-0.5).toFixed(3)); });
  }
  function startBg(){
    if(bg) return;
    bg=document.createElement('div'); bg.id='lux-bg';
    bg.innerHTML='<i class="lux-blob b1"></i><i class="lux-blob b2"></i><i class="lux-blob b3"></i><i class="lux-blob b4"></i>';
    document.body.insertBefore(bg,document.body.firstChild);
    if(!reduce) addEventListener('pointermove',onMove,{passive:true});
  }
  function stopBg(){ removeEventListener('pointermove',onMove); if(bg){ bg.remove(); bg=null; } }
  function greet(){
    var h=document.getElementById('page-title'); if(!h) return;
    var g=document.getElementById('lux-greet');
    if(!g){ g=document.createElement('div'); g.id='lux-greet'; h.parentNode.insertBefore(g,h); }
    var d=new Date(), hr=d.getHours(), t=hr>=5&&hr<11?'صبح بخیر':hr>=11&&hr<15?'ظهر بخیر':hr>=15&&hr<19?'عصر بخیر':'شب بخیر', ds='';
    try{ ds=d.toLocaleDateString('fa-IR',{weekday:'long',day:'numeric',month:'long'}); }catch(x){}
    g.innerHTML='<b>'+t+'</b><span>'+ds+'</span>';
  }
  function place(){
    if(!cur||!nav||!ind) return;
    var a=nav.querySelector('button.act'); if(!a) return;
    ind.style.left=a.offsetLeft+'px'; ind.style.top=a.offsetTop+'px';
    ind.style.width=a.offsetWidth+'px'; ind.style.height=a.offsetHeight+'px';
  }
  function settle(){ [30,250,600,1200].forEach(function(t){ setTimeout(place,t); }); }
  function startInd(){
    nav=document.querySelector('.nav'); if(!nav) return;
    if(ind){ settle(); return; }
    ind=document.createElement('span'); ind.className='lux-ind'; nav.insertBefore(ind,nav.firstChild);
    nav.classList.add('lux-ind-on');
    ind.style.transition='none'; place(); void ind.offsetWidth; ind.style.transition='';
    if(window.MutationObserver){ mo=new MutationObserver(function(){ place(); });
      nav.querySelectorAll('button').forEach(function(b){ mo.observe(b,{attributes:true,attributeFilter:['class']}); });
      var va=document.getElementById('view-app'); if(va) mo.observe(va,{attributes:true,attributeFilter:['class']}); }
    addEventListener('resize',place);
    if(window.ResizeObserver){ try{ new ResizeObserver(function(){ place(); }).observe(nav); }catch(x){} }
    settle();
    if(document.fonts&&document.fonts.addEventListener) document.fonts.addEventListener('loadingdone',place);
  }
  function stopInd(){
    if(mo){ mo.disconnect(); mo=null; } removeEventListener('resize',place);
    if(ind){ ind.remove(); ind=null; } if(nav){ nav.classList.remove('lux-ind-on'); }
  }
  function toLat(el){ var t=el.textContent, n=t.replace(/[۰-۹]/g,function(c){ return String(FD.indexOf(c)); }); if(n!==t) el.textContent=n; }
  function toFa(el){ var t=el.textContent, n=t.replace(/[0-9]/g,function(c){ return FD.charAt(+c); }); if(n!==t) el.textContent=n; }
  function digits(){ var L=cur&&SK[cur].lat; if(L) document.querySelectorAll('.stat .val').forEach(toLat); else document.querySelectorAll('.stat .val[data-v]').forEach(toFa); }
  if(window.MutationObserver){
    var ob=new MutationObserver(function(ms){ if(!cur||!SK[cur].lat) return; ms.forEach(function(m){ var el=m.target.nodeType===3?m.target.parentNode:m.target; if(el&&el.closest){ var v=el.closest('.stat .val'); if(v) toLat(v); } }); });
    document.querySelectorAll('.stat .val').forEach(function(el){ ob.observe(el,{childList:true,characterData:true,subtree:true}); });
  }
  function apply(k){
    var was=cur; cur=SK[k]?k:'';
    if(cur){ fonts(cur); startBg(); greet(); startInd(); digits(); }
    else { stopBg(); stopInd(); if(was) digits(); }
  }
  window.__luxApply=apply;
  setInterval(function(){ if(cur) greet(); },60000);
  var s0=R.getAttribute('data-skin'); if(SK[s0]) apply(s0);
})();
</script>
<style>
#upd-button{position:relative;white-space:nowrap} #upd-button.has-update{border-color:#d4af37;color:#e5c45f} #upd-dot{display:none;width:7px;height:7px;border-radius:50%;background:#e8c14e;margin-inline-start:5px} #upd-button.has-update #upd-dot{display:inline-block}
#upd-overlay{position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:20px;background:rgba(7,5,17,.76);backdrop-filter:blur(6px);direction:rtl} #upd-overlay[hidden]{display:none!important}
#upd-dialog{width:min(100%,410px);max-height:calc(100dvh - 40px);overflow:auto;background:#120c24;color:#ede6fa;border:1px solid #745d25;border-radius:22px;padding:20px;box-shadow:0 20px 70px #0009;font-family:inherit}
#upd-dialog h2{font-size:17px;margin:0 0 17px;color:#f5e5a3} #upd-versions{display:flex;gap:10px} #upd-versions>div{flex:1;border:1px solid #382653;border-radius:14px;padding:12px;background:#1a1130;min-width:0} #upd-versions small{display:block;color:#ab9cba;font-size:11px} #upd-versions strong{display:block;margin-top:6px;font-size:16px;direction:ltr;text-align:right;color:#f0d374}
#upd-changes-box{margin-top:15px;padding:14px;border:1px dashed #735b28;border-radius:15px;background:#16101d;font-size:13px;line-height:1.8} #upd-changes-box strong{color:#f0d374} #upd-changes{padding:0 20px 0 0;margin:9px 0 0} #upd-changes li{padding:2px 0;overflow-wrap:anywhere}
#upd-actions{display:flex;gap:8px;margin-top:16px;flex-wrap:wrap} #upd-installer,#upd-close{font:inherit;font-size:13px;font-weight:700;border-radius:12px;padding:10px 13px;cursor:pointer;text-decoration:none;text-align:center} #upd-installer{flex:1;background:#e1bd57;color:#201606;border:1px solid #e1bd57} #upd-close{background:#221834;border:1px solid #725a2c;color:#eee} #upd-hint{font-size:11px;color:#ab9cba;margin-top:12px;line-height:1.8} #upd-status{font-size:11px;color:inherit;max-width:200px;line-height:1.4}
@media(max-width:520px){#upd-button{font-size:11px;padding:7px}#upd-status{display:none}#upd-overlay{padding:14px}}
</style>
<div id="upd-overlay" hidden>
  <div id="upd-dialog" role="dialog" aria-modal="true" aria-labelledby="upd-title">
    <h2 id="upd-title">نسخهٔ جدید پنل منتشر شد!</h2>
    <div id="upd-versions"><div><small>نسخهٔ فعلی شما</small><strong id="upd-current"></strong></div><div><small>نسخهٔ جدید</small><strong id="upd-latest"></strong></div></div>
    <div id="upd-changes-box"><strong>تغییرات این نسخه</strong><ul id="upd-changes"></ul></div>
    <div id="upd-actions"><a id="upd-installer" href="https://god-installer.pedy-h1.workers.dev/" target="_blank" rel="noopener noreferrer">رفتن به نصاب ↗</a><button type="button" id="upd-close">بعداً یادآوری کن</button></div>
    <div id="upd-hint">آپدیت خودکار انجام نمی‌شود؛ در صورت تمایل از نصاب استفاده کن.</div>
  </div>
</div>

<script>
(function () {
  'use strict';
  var CURRENT = '1.1.0';
  var META_URL = 'https://raw.githubusercontent.com/godpedy/god-panel/main/update.json';
  var KEY = 'god-panel-update-v3', INTERVAL = 86400000;
  var app = document.getElementById('view-app'), button = document.getElementById('upd-button');
  var status = document.getElementById('upd-status'), modal = document.getElementById('upd-overlay');
  var close = document.getElementById('upd-close'), latest = null, pending = false, timer = null;
  if (!app || !button || !modal) return;
  function read() { try { var x = JSON.parse(localStorage.getItem(KEY) || '{}'); return x && typeof x === 'object' ? x : {}; } catch (e) { return {}; } }
  function write(x) { try { localStorage.setItem(KEY, JSON.stringify(x)); } catch (e) {} }
  function active() { return !app.classList.contains('hide'); }
  function version(v) {
    if (typeof v !== 'string' || !/^[0-9]{1,6}[.][0-9]{1,6}[.][0-9]{1,6}$/.test(v)) return null;
    return v.split('.').map(function (n) { return Number(n); });
  }
  function newer(v) {
    var a = version(v), b = version(CURRENT);
    if (!a || !b) return false;
    for (var i = 0; i < 3; i++) if (a[i] !== b[i]) return a[i] > b[i];
    return false;
  }
  function safeInstaller(v) {
    try { var u = new window.URL(v); return typeof v === 'string' && u.protocol === 'https:' && u.hostname === 'god-installer.pedy-h1.workers.dev' && !u.port && !u.username && !u.password; } catch (e) { return false; }
  }
  function valid(j) {
    return j && typeof j === 'object' && version(j.version) && safeInstaller(j.installer) && Array.isArray(j.changes) && j.changes.length <= 20 && j.changes.every(function (x) { return typeof x === 'string' && x.length <= 300; });
  }
  function hideModal() { modal.hidden = true; button.focus(); }
  function shouldNotify(cache, v) { return cache.dismissed !== v || typeof cache.dismissedAt !== 'number' || Date.now() - cache.dismissedAt >= INTERVAL || cache.dismissedAt > Date.now(); }
  function draw(j, open) {
    latest = j;
    var isNew = newer(j.version);
    button.classList.toggle('has-update', isNew);
    document.getElementById('upd-button-text').textContent = isNew ? 'آپدیت جدید' : 'بررسی آپدیت';
    if (!isNew) return;
    document.getElementById('upd-installer').href = j.installer;
    document.getElementById('upd-current').textContent = CURRENT;
    document.getElementById('upd-latest').textContent = j.version;
    var ul = document.getElementById('upd-changes'); ul.textContent = '';
    var items = j.changes.length ? j.changes : ['توضیحی برای این نسخه ثبت نشده است.'];
    items.forEach(function (item) { var li = document.createElement('li'); li.textContent = item; ul.appendChild(li); });
    if (open && active()) { modal.hidden = false; close.focus(); }
  }
  function schedule(ms) { clearTimeout(timer); if (active()) timer = setTimeout(function () { check(false); }, Math.max(1000, ms)); }
  function check(manual) {
    if (!active() || pending) return;
    var cache = read(), now = Date.now();
    if (!manual && typeof cache.at === 'number' && cache.at <= now && now - cache.at < INTERVAL && valid(cache.data)) {
      draw(cache.data, shouldNotify(cache, cache.data.version));
      schedule(INTERVAL - (now - cache.at)); return;
    }
    pending = true; button.disabled = true; status.textContent = 'در حال بررسی…';
    var controller = new AbortController(); var timeout = setTimeout(function () { controller.abort(); }, 12000);
    fetch(META_URL, { method: 'GET', mode: 'cors', credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store', signal: controller.signal })
      .then(function (r) { if (!r.ok) throw new Error('http'); return r.text(); })
      .then(function (s) {
        if (s.length > 16000) throw new Error('size');
        var j = JSON.parse(s); if (!valid(j)) throw new Error('data');
        if (!active()) return;
        var saved = read(); saved.at = Date.now(); saved.data = { version: j.version, changes: j.changes, installer: j.installer }; write(saved);
        draw(saved.data, manual || shouldNotify(saved, j.version));
        status.textContent = newer(j.version) ? 'نسخهٔ جدید موجود است' : (version(j.version).join('.') === version(CURRENT).join('.') ? 'پنل به‌روز است' : 'نسخهٔ نصب‌شده از نسخهٔ منتشرشده جدیدتر است');
        if (manual && !newer(j.version)) alert(status.textContent);
        schedule(INTERVAL);
      }).catch(function () {
        if (!active()) return;
        status.textContent = 'بررسی ناموفق؛ بعداً دوباره تلاش کن';
        if (manual) alert('بررسی آپدیت ناموفق بود؛ اتصال به گیت‌هاب را بررسی کن و دوباره تلاش کن.');
        schedule(3600000);
      }).finally(function () { clearTimeout(timeout); pending = false; button.disabled = false; });
  }
  button.addEventListener('click', function () { check(true); });
  close.addEventListener('click', function () { var x = read(); if (latest) { x.dismissed = latest.version; x.dismissedAt = Date.now(); write(x); } hideModal(); });
  modal.addEventListener('click', function (e) { if (e.target === modal) close.click(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) close.click(); });
  var observer = new MutationObserver(function () { if (active()) check(false); else { clearTimeout(timer); modal.hidden = true; } });
  observer.observe(app, { attributes: true, attributeFilter: ['class'] });
  if (active()) check(false);
})();

</script>
</body>
</html>`;
var fa = `<!doctype html>
<html dir="rtl" lang="fa">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#04060e">
<title>GOD — اشتراک</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css">
<link rel="icon" href="${G}">
<style>
*{box-sizing:border-box;margin:0;padding:0}
:root{
  --g:214,176,62; --p:139,92,246;
  --bg0:#06040c; --bg1:#0b0716; --card:rgba(22,15,40,.78); --card2:rgba(14,9,28,.92);
  --line:rgba(139,92,246,.24); --line2:rgba(214,176,62,.40);
  --blue:#d6b03e; --cyan:#a78bfa; --txt:#f3eefc; --mut:#a89ec6; --mut2:#6f6590;
  --ok:#2fd98a; --warn:#ffb020; --bad:#ff5470; --rad:16px;
  --glow:0 0 24px rgba(139,92,246,.28); --accLt:#fbeeb8; --accHi:#f5dc8a;
  --accGrad:linear-gradient(135deg,#c79b2d,#f6dc82); --accGrad2:linear-gradient(90deg,#7c3aed,#d6b03e);
  --numGrad:linear-gradient(135deg,#f9e9a8,#d6b03e); --accTextGrad:linear-gradient(135deg,#fff6d6,#f5dc8a 45%,#c4a1ff);
  --cardGrad:linear-gradient(160deg,rgba(32,21,58,.9),rgba(12,8,24,.95));
  --sideGrad:linear-gradient(180deg,rgba(20,13,38,.97),rgba(8,5,16,.99));
  --ringGrad:linear-gradient(135deg,rgba(139,92,246,.55),rgba(139,92,246,0) 40%,rgba(214,176,62,.45) 85%);
  --conic:conic-gradient(from 0deg,#7c3aed,#f5dc8a,#a855f7,#7c3aed);
  --orbA:#2a1550; --orbB:#2a1550; --orbC:#2a1550; --star:#d6b03e;
}
html[data-skin="gold"]:root{
  --g:212,175,55; --p:150,140,120;
  --bg0:#08080b; --bg1:#0e0e12; --card:rgba(20,20,26,.80); --card2:rgba(12,12,16,.92);
  --line:rgba(255,255,255,.09); --line2:rgba(212,175,55,.40);
  --blue:#d4af37; --cyan:#f2d675; --txt:#f5f1e6; --mut:#a8a396; --mut2:#6e6a60;
  --glow:0 0 24px rgba(212,175,55,.22); --accLt:#fbeeb8; --accHi:#f2d675;
  --accGrad:linear-gradient(135deg,#c79b2d,#f6dc82); --accGrad2:linear-gradient(90deg,#b8932b,#f2d675);
  --numGrad:linear-gradient(135deg,#f9e9a8,#d4af37); --accTextGrad:linear-gradient(135deg,#fff6d6,#f2d675 60%,#d4af37);
  --cardGrad:linear-gradient(160deg,rgba(26,26,32,.92),rgba(12,12,16,.95));
  --sideGrad:linear-gradient(180deg,rgba(16,16,20,.98),rgba(8,8,11,.99));
  --ringGrad:linear-gradient(135deg,rgba(212,175,55,.55),rgba(212,175,55,0) 45%,rgba(212,175,55,.35) 90%);
  --conic:conic-gradient(from 0deg,#d4af37,#f6dc82,#8a6d1c,#d4af37);
}
body{font-family:Vazirmatn,'Segoe UI',Tahoma,sans-serif;background:var(--bg0);color:var(--txt);min-height:100vh;padding:26px 14px 60px;overflow-x:hidden}
body::before{content:'';position:fixed;inset:0;z-index:-2;background:
 radial-gradient(900px 460px at 50% -8%,color-mix(in srgb,var(--blue) 22%,transparent),transparent 62%),
 radial-gradient(700px 400px at 100% 105%,color-mix(in srgb,var(--cyan) 14%,transparent),transparent 60%),var(--bg0)}
body::after{content:'';position:fixed;inset:0;z-index:-1;opacity:.45;pointer-events:none;
 background-image:radial-gradient(color-mix(in srgb,var(--blue) 10%,transparent) 1px,transparent 1px);background-size:26px 26px}
.wrap{max-width:780px;margin:0 auto}
.hide{display:none!important}
a{color:var(--cyan);text-decoration:none}
.icn{width:1.05em;height:1.05em;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex-shrink:0;vertical-align:-0.18em}
.head{text-align:center;margin-bottom:22px;perspective:900px}
/* ---------- لوگو و هاله چرخان ---------- */
.hwrap{display:grid;place-items:center;transform-style:preserve-3d;transition:transform .25s ease-out}
.halo{width:104px;height:104px;position:relative;display:grid;place-items:center;transform-style:preserve-3d;animation:logofloat 5.2s ease-in-out infinite}
.halo img{width:100%;height:100%;object-fit:cover;object-position:center;border-radius:50%;display:block;position:relative;z-index:2;box-shadow:0 0 34px color-mix(in srgb,var(--blue) 55%,transparent)}
.halo::before{content:'';position:absolute;inset:-7px;border-radius:50%;border:2px solid transparent;
 background:var(--conic) border-box;
 -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;
 animation:spin 5.5s linear infinite;filter:drop-shadow(0 0 10px color-mix(in srgb,var(--blue) 60%,transparent))}
.halo::after{content:'';position:absolute;inset:-20px;border-radius:50%;z-index:0;pointer-events:none;
 background:radial-gradient(circle,color-mix(in srgb,var(--blue) 22%,transparent),transparent 68%);animation:pulse 3.2s ease-in-out infinite}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes logofloat{0%,100%{transform:rotateY(-10deg) rotateX(6deg) translateY(0)}50%{transform:rotateY(10deg) rotateX(-6deg) translateY(-9px)}}
@keyframes pulse{0%,100%{opacity:.5;transform:scale(1)}50%{opacity:1;transform:scale(1.12)}}
.brand{font-size:31px;font-weight:900;letter-spacing:5px;
 background:var(--accTextGrad);-webkit-background-clip:text;background-clip:text;color:transparent}
.subt{color:var(--mut);font-size:12.5px;margin-top:6px}
.chip{display:inline-flex;align-items:center;gap:6px;font-size:11px;padding:3.5px 11px;border-radius:99px;border:1px solid var(--line2);color:var(--accHi);margin:3px;background:color-mix(in srgb,var(--bg0) 60%,transparent)}
.chip .icn{width:12px;height:12px}
.chip.clk{cursor:pointer;transition:background .2s}
.chip.clk:hover{background:color-mix(in srgb,var(--blue) 16%,transparent);color:var(--accLt)}
.card{background:color-mix(in srgb,var(--blue) 7%,#0a1120);border:1px solid var(--line);border-radius:17px;padding:20px;margin-bottom:15px;backdrop-filter:blur(10px);position:relative}
.card::before{content:'';position:absolute;inset:-1px;border-radius:18px;padding:1px;pointer-events:none;opacity:0;transition:opacity .25s;
 background:var(--ringGrad);
 -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
.card:hover::before{opacity:1}
.card h2{font-size:15.5px;font-weight:800;display:flex;align-items:center;gap:9px;margin-bottom:13px;flex-wrap:wrap}
.card h2 .ln{flex:1;height:1px;background:linear-gradient(90deg,var(--line2),transparent)}
.card h2 .hic{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 32%,transparent),color-mix(in srgb,var(--cyan) 14%,transparent));border:1px solid var(--line2);color:var(--accLt);flex-shrink:0}
.card h2 .hic .icn{width:16px;height:16px}
.badge{display:inline-block;font-size:10px;padding:2.5px 9px;border-radius:99px;border:1px solid var(--line2);color:var(--accLt)}
.strow{display:flex;gap:9px;flex-wrap:wrap;margin-bottom:12px}
.st{flex:1;min-width:118px;background:color-mix(in srgb,var(--bg0) 70%,transparent);border:1px solid var(--line);border-radius:12px;padding:10px 13px}
.st .l{font-size:10.5px;color:var(--mut);display:flex;align-items:center;gap:6px}
.st .l .icn{width:13px;height:13px;color:var(--accHi)}
.st .v{font-size:14.5px;font-weight:800;margin-top:4px}
.pb{height:7px;background:color-mix(in srgb,var(--blue) 13%,transparent);border-radius:99px;overflow:hidden;margin:6px 0 2px}
.pb i{display:block;height:100%;border-radius:99px;background:var(--accGrad2);box-shadow:0 0 9px color-mix(in srgb,var(--cyan) 50%,transparent);position:relative;overflow:hidden;transition:width .8s cubic-bezier(.2,.8,.2,1)}
.pb i::after{content:'';position:absolute;top:0;left:-60%;width:45%;height:100%;transform:skewX(-18deg);
 background:linear-gradient(90deg,transparent,rgba(255,255,255,.35),transparent);animation:sweep 3.4s ease-in-out infinite}
@keyframes sweep{0%{left:-60%}55%,100%{left:130%}}
/* کارت بالای کاربر: رینگ + آمار */
.ucard-top{display:flex;gap:16px;align-items:center;flex-wrap:wrap;margin-bottom:13px}
.uring{position:relative;width:96px;height:96px;flex-shrink:0;margin:0 auto}
.uring svg{width:96px;height:96px;transform:rotate(-90deg);display:block}
.uring circle{fill:none;stroke-width:8;stroke-linecap:round}
.uring .bgc{stroke:color-mix(in srgb,var(--blue) 14%,transparent)}
.uring .fgc{stroke:url(#rg2);filter:drop-shadow(0 0 7px color-mix(in srgb,var(--cyan) 50%,transparent));transition:stroke-dashoffset .9s cubic-bezier(.2,.8,.2,1)}
#rg2 stop:nth-child(1){stop-color:var(--blue)}
#rg2 stop:nth-child(2){stop-color:var(--cyan)}
.uring .ulbl{position:absolute;inset:0;display:grid;place-items:center;text-align:center}
.uring .ulbl b{font-size:16px;font-weight:900;color:var(--accHi);display:block;line-height:1.1}
.uring .ulbl span{font-size:8.5px;color:var(--mut2);display:block;margin-top:1px}
.ustats{flex:1;min-width:210px}
.uav{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;font-weight:900;font-size:15px;color:var(--txt);flex-shrink:0;background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 55%,transparent),color-mix(in srgb,var(--cyan) 30%,transparent));border:1px solid var(--line2);box-shadow:0 4px 14px color-mix(in srgb,var(--blue) 28%,transparent)}
.stt{display:inline-flex;align-items:center;gap:5px;font-size:11px;padding:3px 10px;border-radius:99px}
.stt.on{color:var(--ok);background:rgba(47,217,138,.1)}
.stt.off{color:var(--bad);background:rgba(255,84,112,.1)}
.stt.exp{color:var(--warn);background:rgba(255,176,32,.1)}
/* کاشی‌های مشخصات ${_k(245)} */
.ctrow{display:grid;grid-template-columns:repeat(auto-fit,minmax(105px,1fr));gap:8px;margin:4px 0 13px}
.ct{background:color-mix(in srgb,var(--bg0) 65%,transparent);border:1px solid var(--line);border-radius:11px;padding:8.5px 11px;text-align:center}
.ct .c1{font-size:10px;color:var(--mut2)}
.ct .c2{font-size:12px;font-weight:800;color:var(--accLt);margin-top:3px;direction:ltr}
.ct .c2.fa{direction:rtl}
.lb{display:flex;align-items:center;gap:8px;background:rgba(2,5,12,.85);border:1px solid var(--line);border-radius:11px;padding:9px 12px;margin-bottom:7px;transition:border .2s}
.ltag{display:flex;align-items:center;gap:6px;margin:13px 0 5px;font-size:10.3px;color:var(--accHi);direction:rtl}
.ltag .lbar{flex:1;height:1px;background:var(--line)}
.ltag b{font-weight:700;font-family:ui-monospace,monospace;font-size:10px;letter-spacing:.2px}
.ltag span.kind{font-size:8.8px;font-weight:800;padding:1.5px 8px;border-radius:99px;border:1px solid var(--line2);color:var(--mut)}
.ltag.k-ip span.kind{color:#7ee2b8;border-color:rgba(46,217,138,.4)}
.ltag.k-ex span.kind{color:#fcd34d;border-color:rgba(255,176,32,.4)}
.lb:hover{border-color:var(--line2)}
.lb code{flex:1;direction:ltr;text-align:left;font-size:10.5px;color:var(--accLt);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:ui-monospace,monospace}
.cp{cursor:pointer;font-size:11px;padding:4.5px 11px;border-radius:8px;border:1px solid var(--line2);background:color-mix(in srgb,var(--blue) 10%,transparent);color:var(--accLt);white-space:nowrap;font-weight:700;display:inline-flex;align-items:center;gap:5px}
.cp:hover{background:color-mix(in srgb,var(--blue) 22%,transparent)}
.cp .icn{width:12px;height:12px}
.acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:5px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;border:none;cursor:pointer;border-radius:11px;
 padding:10px 19px;font-size:13.5px;font-weight:700;font-family:inherit;color:#fff;
 background:var(--accGrad);box-shadow:0 0 20px color-mix(in srgb,var(--blue) 30%,transparent);transition:filter .2s,transform .15s}
.btn:hover{filter:brightness(1.13);transform:translateY(-1px)}
.btn .icn{width:15px;height:15px}
.btn.ghost{background:color-mix(in srgb,var(--blue) 10%,transparent);border:1px solid var(--line2);box-shadow:none;color:var(--accLt)}
/* دانلود کلاینت‌ها */
.clrow{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:9px}
.cl{display:flex;align-items:center;gap:10px;background:color-mix(in srgb,var(--bg0) 70%,transparent);border:1px solid var(--line);border-radius:12px;padding:10px 13px;color:var(--txt);transition:all .2s}
.cl:hover{border-color:var(--line2);background:color-mix(in srgb,var(--blue) 10%,transparent);transform:translateY(-2px)}
.cl .ci{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;color:var(--accLt);background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 30%,transparent),color-mix(in srgb,var(--cyan) 14%,transparent));border:1px solid var(--line2);flex-shrink:0}
.cl .cn{font-size:12.5px;font-weight:800}
.cl .cp2{font-size:10px;color:var(--mut);margin-top:2px}
/* هشدار */
.warnb{display:flex;gap:11px;align-items:flex-start;border:1px solid rgba(255,176,32,.4);background:rgba(255,176,32,.08);border-radius:13px;padding:13px 15px;font-size:12.5px;line-height:1.9;color:#ffd88a;margin-bottom:15px}
.warnb .icn{width:19px;height:19px;margin-top:3px;flex-shrink:0}
.warnb a{color:#ffd88a;text-decoration:underline}
.qbox{background:#fff;border-radius:15px;padding:15px;box-shadow:0 24px 70px rgba(0,0,0,.7)}
.qbox svg{width:230px;height:230px;display:block}
.qrline{display:flex;justify-content:center;padding:14px;background:#fff;border-radius:14px;margin-top:13px}
.qrline svg{width:200px;height:200px}
.mask{position:fixed;inset:0;background:rgba(2,5,14,.8);backdrop-filter:blur(6px);z-index:50;display:flex;align-items:center;justify-content:center;padding:18px}
#toast{position:fixed;bottom:24px;right:50%;transform:translateX(50%);background:var(--accGrad);color:#fff;
 padding:11px 24px;border-radius:13px;font-size:13.5px;font-weight:700;box-shadow:0 12px 34px rgba(8,47,116,.5);z-index:99}
.foot{text-align:center;color:var(--mut2);font-size:11.5px;margin-top:26px;line-height:2.2}
.foot .flogo{width:20px;height:20px;object-fit:cover;border-radius:50%;vertical-align:-5px;margin-left:5px}
.foot .flink{display:inline-flex;align-items:center;gap:6px}
.foot .flink .icn{width:13px;height:13px}
.hint{background:color-mix(in srgb,var(--blue) 7%,transparent);border:1px solid color-mix(in srgb,var(--blue) 20%,transparent);border-radius:12px;padding:11px 14px;font-size:12px;color:#9db7ea;line-height:1.9;margin-bottom:15px}
.uhead{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.uhead .un{font-size:15px;font-weight:900;color:var(--txt)}
/* تست پینگ + نکات سرعت */
.tips{display:flex;flex-direction:column;gap:9px;margin-top:6px}
.tip{display:flex;gap:9px;align-items:flex-start;font-size:12px;color:#9db7ea;line-height:1.85;background:color-mix(in srgb,var(--bg0) 55%,transparent);border:1px solid var(--line);border-radius:11px;padding:9px 12px;transition:border .2s}
.tip:hover{border-color:var(--line2)}
.tip .icn{width:15px;height:15px;color:var(--accHi);margin-top:4px;flex-shrink:0}
.tip b{color:var(--accLt)}
#ping-val{font-size:16px;font-weight:900}
.pingrow{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:11px}
/* ---------- وضعیت متصلین زنده و ${_k(244)} تلگرام ---------- */
@keyframes fadeUp2{from{opacity:0;transform:translateY(13px)}to{opacity:1;transform:none}}
@keyframes popIn2{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:scale(1)}}
@keyframes livePulse{0%,100%{box-shadow:0 0 0 0 rgba(47,217,138,.5)}70%{box-shadow:0 0 0 7px rgba(47,217,138,0)}}
@keyframes rippleX{to{transform:scale(3);opacity:0}}
@keyframes shineMove{0%{transform:translateX(-170%) skewX(-18deg)}100%{transform:translateX(280%) skewX(-18deg)}}
#users .card{animation:fadeUp2 .55s cubic-bezier(.22,.9,.36,1) both}
#users .card:nth-child(2){animation-delay:.08s}#users .card:nth-child(3){animation-delay:.16s}#users .card:nth-child(4){animation-delay:.24s}
.cp{position:relative;overflow:hidden}
.btn{position:relative;overflow:hidden;transition:transform .16s cubic-bezier(.34,1.56,.64,1),filter .2s}
.btn:active{transform:translateY(0) scale(.94)}
.btn::before{content:'';position:absolute;inset:0;background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.3) 50%,transparent 62%);transform:translateX(-170%) skewX(-18deg);pointer-events:none}
.btn:hover::before{animation:shineMove .9s ease}
.ripple{position:absolute;border-radius:50%;background:rgba(255,255,255,.4);pointer-events:none;animation:rippleX .65s ease-out forwards}
.conns{display:inline-flex;align-items:center;gap:7px;font-size:11.5px;font-weight:800;padding:3px 11px;border-radius:99px;border:1px solid var(--line2);color:var(--mut)}
.conns.on{color:var(--ok);border-color:rgba(47,217,138,.45);background:rgba(47,217,138,.09)}
.conns i{width:7px;height:7px;border-radius:99px;background:currentColor}
.conns.on i{animation:livePulse 1.7s infinite}
.tgcard2{border:1px solid color-mix(in srgb,#229ED9 34%,transparent);background:linear-gradient(135deg,rgba(34,158,217,.12),rgba(34,158,217,.03));border-radius:17px;padding:17px;margin-bottom:16px;animation:fadeUp2 .5s both}
.tgcard2 h2{display:flex;align-items:center;gap:9px;font-size:14.5px;margin-bottom:10px}
.tgres{border:1px dashed var(--line2);border-radius:14px;padding:13px;margin-top:12px;animation:popIn2 .4s cubic-bezier(.34,1.56,.64,1) both}
.tg-host{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin-bottom:10px}
.tg-host b{font-family:ui-monospace,monospace;font-size:12.5px;color:var(--accLt);direction:ltr}
.tg-ms{font-size:11px;font-weight:800;padding:3px 10px;border-radius:99px;border:1px solid}
.tg-ms.g{color:var(--ok);border-color:rgba(47,217,138,.4);background:rgba(47,217,138,.08)}
.tg-ms.m{color:#ffd88a;border-color:rgba(255,176,32,.4);background:rgba(255,176,32,.08)}
.tg-ms.b{color:var(--bad);border-color:rgba(255,84,112,.4);background:rgba(255,84,112,.08)}
.linkbox{display:flex;align-items:center;gap:8px;border:1px solid var(--line);border-radius:11px;padding:9px 12px;margin-top:8px;background:color-mix(in srgb,var(--bg0) 55%,transparent);flex-wrap:wrap}
.linkbox code{font-size:10.5px;color:var(--accLt);word-break:break-all;flex:1;min-width:140px}
@media (max-width:560px){.ucard-top{flex-direction:column}.ustats{width:100%}}

/* ═══════════ صفحهٔ اشتراک — پایهٔ مشترک پوسته‌های جدید ═══════════ */
#lux-bg{display:none}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]){
  --g:var(--k-rgb); --p:var(--k-rgb);
  --bg0:var(--k-bg); --bg1:var(--k-bg); --card:var(--k-card2); --card2:var(--k-card2);
  --line:var(--k-line); --line2:var(--k-line2);
  --blue:var(--k-acc); --cyan:var(--k-acc2); --txt:var(--k-ink); --mut:var(--k-mut); --mut2:var(--k-mut2);
  --accLt:var(--k-acc-d); --accHi:var(--k-acc-d); --accGrad:var(--k-btn-bg); --accGrad2:var(--k-grad);
  --numGrad:var(--k-grad); --accTextGrad:var(--k-grad); --cardGrad:var(--k-card2); --ringGrad:var(--k-grad); --conic:var(--k-conic);
  --orbA:transparent; --orbB:transparent; --orbC:transparent; --star:var(--k-acc); --k-in-bc:var(--k-line2);
}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) body{background:var(--k-bg)!important;color:var(--k-ink);padding:34px 16px 90px}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) body::before,html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) body::after{content:none;animation:none}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) #lux-bg{display:block;position:fixed;inset:0;z-index:-3;overflow:hidden;pointer-events:none}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .lux-blob{position:absolute;border-radius:50%;will-change:transform;
  translate:calc(var(--px,0) * var(--d,30px)) calc(var(--py,0) * var(--d,30px));transition:translate 1.2s cubic-bezier(.2,.7,.2,1)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) ::selection{background:var(--k-soft);color:var(--k-ink)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) a{color:var(--k-acc-d)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .wrap{max-width:860px}

/* سربرگ */
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .head{margin-bottom:26px}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .halo::before{filter:none}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .halo::after{animation:none;opacity:.8}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .halo img{box-shadow:0 0 0 4px #fff,0 18px 36px -14px rgba(0,0,0,.45)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .brand{letter-spacing:8px}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .subt{color:var(--k-mut);font-size:13px}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .chip{background:var(--k-card2);border:1px solid var(--k-line2);color:var(--k-ink)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .chip .icn{color:var(--k-acc-d)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .chip.clk:hover{background:var(--k-soft);color:var(--k-ink)}

/* کارت‌ها */
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .card{background:var(--k-card);border:var(--k-card-b);border-radius:var(--k-r);box-shadow:var(--k-shadow);backdrop-filter:none;padding:24px}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .card::before{content:none}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .card:hover{box-shadow:var(--k-shadow-h)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .card h2{font-family:var(--k-fh);font-size:18px;color:var(--k-ink)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .card h2 .hic{background:var(--k-soft);border:1px solid var(--k-line2);color:var(--k-acc-d)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .card h2 .ln{background:linear-gradient(270deg,var(--k-line2),transparent)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .badge{border-color:var(--k-line2);color:var(--k-acc-d);background:var(--k-card2)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .hint{background:var(--k-soft);border:1px solid var(--k-line2);color:var(--k-ink);border-radius:var(--k-r-sm)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .warnb{background:rgba(214,137,16,.1);border-color:rgba(214,137,16,.4);color:#7a4a08}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .warnb a{color:#7a4a08}

/* کاشی‌ها و آمار */
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .st,html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .ct,html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .cl,html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .tip,html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .linkbox{background:var(--k-card2);border:1px solid var(--k-line);color:var(--k-ink);border-radius:var(--k-r-sm)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .st .l,html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .ct .c1,html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .cl .cp2{color:var(--k-mut)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .st .l .icn,html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .tip .icn{color:var(--k-acc-d)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .st .v{color:var(--k-ink);font-family:var(--k-fn)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .ct .c2{color:var(--k-ink)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .tip{color:var(--k-mut)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .tip b{color:var(--k-ink)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .tip:hover,html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .cl:hover{border-color:var(--k-line2);background:var(--k-card2)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .cl .cn{color:var(--k-ink)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .cl .ci{background:var(--k-soft);border:1px solid var(--k-line2);color:var(--k-acc-d)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .pb{background:var(--k-soft);height:8px}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .pb i{background:var(--k-grad);box-shadow:none}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .uring .bgc{stroke:var(--k-soft)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .uring .fgc{filter:none}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .uring .ulbl b{color:var(--k-ink);font-family:var(--k-fn)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .uring .ulbl span{color:var(--k-mut)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .uav{background:var(--k-grad);color:#fff;border:0;box-shadow:0 6px 16px -6px rgba(0,0,0,.35)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .uhead .un{color:var(--k-ink);font-family:var(--k-fh)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .stt.on{color:#1f8a55;background:rgba(31,138,85,.1)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .stt.off{color:#c0392b;background:rgba(192,57,43,.1)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .stt.exp{color:#a8650c;background:rgba(214,137,16,.12)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .conns{background:var(--k-card2);border-color:var(--k-line2);color:var(--k-mut)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .conns.on{color:#1f8a55;border-color:rgba(31,138,85,.4);background:rgba(31,138,85,.08)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) #ping-val{color:var(--k-ink)!important;font-family:var(--k-fn)}

/* لینک‌ها */
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .lb{background:var(--k-in-bg);border:1px solid var(--k-line2);border-radius:var(--k-r-in)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .lb code,html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .linkbox code{color:var(--k-ink)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .ltag{color:var(--k-acc-d)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .ltag .lbar{background:var(--k-line2)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .ltag span.kind{color:var(--k-mut);border-color:var(--k-line2)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .ltag.k-ip span.kind{color:#1f8a55;border-color:rgba(31,138,85,.4)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .ltag.k-ex span.kind{color:#a8650c;border-color:rgba(214,137,16,.45)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .cp{background:var(--k-ghost-bg);border:var(--k-ghost-b);color:var(--k-ghost-fg)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .cp:hover{background:var(--k-soft)}

/* دکمه‌ها */
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .btn{font-weight:800}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .btn:not(.ghost){background:var(--k-btn-bg)!important;color:var(--k-btn-fg)!important;border:var(--k-btn-b)!important;box-shadow:var(--k-btn-sh)!important}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .btn:not(.ghost):hover{filter:none;box-shadow:var(--k-btn-sh-h)!important}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .btn.ghost{background:var(--k-ghost-bg)!important;color:var(--k-ghost-fg)!important;border:var(--k-ghost-b)!important;box-shadow:var(--k-ghost-sh)!important}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .btn.ghost:hover{filter:none;box-shadow:var(--k-btn-sh-h)!important}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .btn::before{display:none}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .tgcard2{background:var(--k-card);border:var(--k-card-b);box-shadow:var(--k-shadow)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .tgres{border-color:var(--k-line2);background:var(--k-card2)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .tg-host b{color:var(--k-ink)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .tg-ms.m{color:#a8650c}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) input:not([type=checkbox]):not([type=radio]),html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) select,html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) textarea{background:var(--k-in-bg);color:var(--k-ink);border-color:var(--k-in-bc)!important}

/* مودال، توست، فوتر */
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .mask{background:var(--k-mask)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .qbox,html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .qrline{box-shadow:var(--k-modal-sh);border:var(--k-card-b)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) #toast{background:var(--k-ink);color:#fff;box-shadow:0 14px 30px -10px rgba(0,0,0,.45)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .foot{color:var(--k-mut)}
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) #users .card{animation:luxRise .6s cubic-bezier(.2,.7,.2,1) both}

/* انتخاب پوسته (برای همهٔ پوسته‌ها، حتی پیش‌فرض) */
#skp-btn{position:fixed;z-index:80;left:18px;bottom:18px;width:50px;height:50px;border-radius:50%;border:0;cursor:pointer;display:grid;place-items:center;
  background:conic-gradient(#8b5cf6,#d6b03e,#ff5fa2,#12a19b,#4d7cff,#8b5cf6);box-shadow:0 12px 28px -8px rgba(0,0,0,.55);transition:transform .3s cubic-bezier(.3,1.6,.5,1)}
#skp-btn:hover{transform:scale(1.08) rotate(20deg)}
#skp-btn i{width:38px;height:38px;border-radius:50%;background:#fff;display:grid;place-items:center;color:#222}
#skp-btn svg{width:20px;height:20px}
#skp{position:fixed;z-index:81;left:18px;bottom:80px;width:230px;padding:10px;border-radius:20px;background:#fffdf8;isolation:isolate;color:#1f1b16;
  box-shadow:0 24px 60px -16px rgba(0,0,0,.5),0 0 0 1px rgba(0,0,0,.06);font-family:Vazirmatn,sans-serif;display:none;transform-origin:bottom left;animation:luxModal .3s cubic-bezier(.2,.8,.2,1)}
#skp.on{display:block}
#skp .t{font-size:12px;font-weight:800;color:#6b6457;padding:4px 8px 8px}
#skp button{display:flex;align-items:center;gap:10px;width:100%;padding:9px 10px;border:0;border-radius:12px;background:transparent;font:700 13px Vazirmatn,sans-serif;color:#1f1b16;cursor:pointer;text-align:right}
#skp button:hover{background:#f3efe7}
#skp button.on{background:#f1e7cf}
#skp button s{width:22px;height:22px;border-radius:50%;flex-shrink:0;box-shadow:0 0 0 2px #fff,0 0 0 3px rgba(0,0,0,.12)}
@media (prefers-reduced-motion:reduce){
 html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) *,html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) *::before,html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) *::after{animation:none!important;transition:none!important}
}
@keyframes luxRise{0%{opacity:0;translate:0 18px}100%{opacity:1;translate:0 0}}
@keyframes luxModal{0%{opacity:0;transform:translateY(16px) scale(.97)}100%{opacity:1;transform:none}}
@keyframes luxShimmer{0%{background-position:0% 50%}100%{background-position:220% 50%}}
@keyframes luxFloat1{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(-60px,50px) scale(1.08)}}
@keyframes luxFloat2{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(70px,-40px) scale(1.1)}}
@keyframes luxFloat3{0%,100%{transform:translate(0,0) scale(1)}50%{transform:translate(-40px,-60px) scale(.92)}}
@keyframes luxSpin{to{transform:rotate(360deg)}}
@keyframes gradShift{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}

html[data-skin="aurora"]{
  --k-rgb:123,92,255; --k-bg:#f3f4fd; --k-ink:#1b1d3a; --k-mut:#666b8f; --k-mut2:#9a9dbb;
  --k-acc:#7b5cff; --k-acc2:#ff5fa2; --k-acc-d:#5b3df0; --k-soft:rgba(123,92,255,.1);
  --k-grad:linear-gradient(120deg,#7b5cff 0%,#c058ff 45%,#ff5fa2 100%);
  --k-conic:conic-gradient(from 0deg,#7b5cff,#ff5fa2,#ffb86b,#5ce1c6,#7b5cff);
  --k-line:rgba(123,92,255,.12); --k-line2:rgba(123,92,255,.26);
  --k-card:linear-gradient(160deg,rgba(255,255,255,.78),rgba(255,255,255,.5)) padding-box,linear-gradient(135deg,rgba(123,92,255,.55),rgba(255,255,255,.7) 40%,rgba(255,95,162,.45) 75%,rgba(92,225,198,.55)) border-box;
  --k-card-b:1.5px solid transparent; --k-card2:rgba(255,255,255,.7);
  --k-shadow:0 20px 50px -24px rgba(70,50,170,.35),inset 0 1px 0 rgba(255,255,255,.9);
  --k-shadow-h:0 30px 60px -24px rgba(70,50,170,.45),inset 0 1px 0 rgba(255,255,255,.9);
  --k-r:28px; --k-r-sm:18px; --k-r-in:16px;
  --k-fh:'Vazirmatn',sans-serif; --k-fn:'Outfit','Vazirmatn',sans-serif;
  --k-btn-bg:linear-gradient(120deg,#7b5cff,#c058ff 50%,#ff5fa2); --k-btn-fg:#fff; --k-btn-b:0;
  --k-btn-sh:0 12px 26px -10px rgba(140,70,255,.65); --k-btn-sh-h:0 18px 34px -10px rgba(140,70,255,.8);
  --k-ghost-bg:rgba(255,255,255,.7); --k-ghost-fg:#4b3fb0; --k-ghost-b:1px solid rgba(123,92,255,.3); --k-ghost-sh:0 6px 16px -10px rgba(70,50,170,.4);
  --k-danger-b:0; --k-danger-sh:0 12px 24px -12px rgba(214,69,69,.7);
  --k-in-bg:rgba(255,255,255,.75); --k-in-b:1px solid rgba(123,92,255,.2); --k-focus:0 0 0 4px rgba(123,92,255,.18);
  --k-mask:rgba(40,30,90,.18); --k-modal:linear-gradient(165deg,rgba(255,255,255,.95),rgba(246,243,255,.92)); --k-modal-sh:0 50px 100px -30px rgba(60,40,160,.5);
}
html[data-skin="persia"]{
  --k-rgb:29,53,119; --k-bg:#f7f0e1; --k-ink:#1b2444; --k-mut:#6a6550; --k-mut2:#a09a84;
  --k-acc:#1d3577; --k-acc2:#12a19b; --k-acc-d:#1d3577; --k-soft:rgba(18,161,155,.1);
  --k-grad:linear-gradient(90deg,#12a19b,#1d3577);
  --k-conic:conic-gradient(from 0deg,#d4a24c,#12a19b,#1d3577,#d4a24c);
  --k-line:rgba(200,150,62,.25); --k-line2:rgba(200,150,62,.5);
  --k-card:#fffcf4; --k-card-b:1px solid rgba(200,150,62,.5); --k-card2:#fffdf8;
  --k-shadow:0 0 0 4px #fffcf4,0 0 0 5px rgba(29,53,119,.2),0 22px 40px -24px rgba(20,40,94,.4);
  --k-shadow-h:0 0 0 4px #fffcf4,0 0 0 5px rgba(18,161,155,.5),0 28px 48px -24px rgba(20,40,94,.5);
  --k-r:18px; --k-r-sm:14px; --k-r-in:12px;
  --k-fh:'Lalezar','Vazirmatn',sans-serif; --k-fn:'Vazirmatn',sans-serif;
  --k-btn-bg:linear-gradient(180deg,#25428f,#1a2f6b); --k-btn-fg:#f6d58e; --k-btn-b:1px solid #c8963e;
  --k-btn-sh:0 8px 18px -10px rgba(20,40,94,.8),inset 0 1px 0 rgba(255,255,255,.15); --k-btn-sh-h:0 12px 24px -10px rgba(18,161,155,.7),inset 0 1px 0 rgba(255,255,255,.2);
  --k-ghost-bg:#fffcf4; --k-ghost-fg:#1d3577; --k-ghost-b:1px solid rgba(29,53,119,.35); --k-ghost-sh:none;
  --k-danger-b:1px solid #8f2a1f; --k-danger-sh:0 8px 18px -10px rgba(143,42,31,.7);
  --k-in-bg:#fffdf8; --k-in-b:1px solid rgba(200,150,62,.45); --k-focus:0 0 0 3px rgba(18,161,155,.22);
  --k-mask:rgba(20,30,60,.35); --k-modal:#fffcf4; --k-modal-sh:0 0 0 6px #fffcf4,0 0 0 7px rgba(200,150,62,.6),0 50px 100px -30px rgba(20,30,70,.6);
}
html[data-skin="pop"]{
  --k-rgb:17,17,17; --k-bg:#fff3d9; --k-ink:#111; --k-mut:#4a4538; --k-mut2:#8a8270;
  --k-acc:#4d7cff; --k-acc2:#ff6b9a; --k-acc-d:#111; --k-soft:#fff0b8;
  --k-grad:linear-gradient(90deg,#4d7cff,#4d7cff);
  --k-conic:conic-gradient(#ffd23f,#ff6b9a,#4d7cff,#2ed47a,#ffd23f);
  --k-line:rgba(17,17,17,.18); --k-line2:#111;
  --k-card:#fff; --k-card-b:3px solid #111; --k-card2:#fff;
  --k-shadow:6px 6px 0 #111; --k-shadow-h:9px 9px 0 #111;
  --k-r:16px; --k-r-sm:12px; --k-r-in:12px;
  --k-fh:'Vazirmatn',sans-serif; --k-fn:'Space Grotesk','Vazirmatn',sans-serif;
  --k-btn-bg:#ffd23f; --k-btn-fg:#111; --k-btn-b:3px solid #111;
  --k-btn-sh:4px 4px 0 #111; --k-btn-sh-h:6px 6px 0 #111;
  --k-ghost-bg:#fff; --k-ghost-fg:#111; --k-ghost-b:3px solid #111; --k-ghost-sh:4px 4px 0 #111;
  --k-danger-b:3px solid #111; --k-danger-sh:4px 4px 0 #111;
  --k-in-bg:#fff; --k-in-b:3px solid #111; --k-in-bc:#111; --k-focus:4px 4px 0 #4d7cff;
  --k-mask:rgba(255,243,217,.75); --k-modal:#fff; --k-modal-sh:12px 12px 0 #111;
}

/* ═══════════ صفحهٔ اشتراک — امضای هر پوسته ═══════════ */

/* ── LUXE ── */
html[data-skin="lux"]{
  --k-rgb:184,145,58; --k-bg:#f6f0e6; --k-ink:#26221c; --k-mut:#7d7466; --k-mut2:#a39a8b;
  --k-acc:#b8913a; --k-acc2:#c98b7a; --k-acc-d:#8a6a1f; --k-soft:rgba(184,145,58,.12);
  --k-grad:linear-gradient(115deg,#8f6b1f 0%,#c9a24a 20%,#f3dc95 40%,#fff3cf 50%,#e2c06b 62%,#a67c2a 82%,#7d5a17 100%);
  --k-foilT:linear-gradient(115deg,#7a5714 0%,#a98128 25%,#d9b65c 45%,#efd48a 52%,#b88d2f 64%,#8a6418 85%,#6b4c10 100%);
  --k-conic:conic-gradient(from 0deg,#c9a24a,#f3dc95,#c98b7a,#c9a24a);
  --k-line:rgba(176,141,74,.18); --k-line2:rgba(176,141,74,.38);
  --k-card:linear-gradient(165deg,rgba(255,255,255,.9),rgba(255,255,255,.62)); --k-card-b:1px solid rgba(255,255,255,.92); --k-card2:rgba(255,255,255,.82);
  --k-shadow:inset 0 1px 0 #fff,0 24px 48px -26px rgba(90,65,25,.3); --k-shadow-h:inset 0 1px 0 #fff,0 34px 60px -28px rgba(90,65,25,.4);
  --k-r:26px; --k-r-sm:16px; --k-r-in:14px;
  --k-fh:'Parastoo','Vazirmatn',serif; --k-fn:'Playfair Display','Parastoo','Vazirmatn',serif;
  --k-btn-bg:#26221c; --k-btn-fg:#f3dc95; --k-btn-b:0; --k-btn-sh:0 12px 24px -12px rgba(38,34,28,.7); --k-btn-sh-h:0 16px 30px -12px rgba(150,110,30,.6);
  --k-ghost-bg:rgba(255,255,255,.88); --k-ghost-fg:#7a5d1e; --k-ghost-b:1px solid rgba(184,145,58,.4); --k-ghost-sh:0 6px 14px -8px rgba(90,65,25,.25);
  --k-in-bg:rgba(255,255,255,.85); --k-mask:rgba(70,55,30,.25); --k-modal-sh:0 40px 80px -30px rgba(70,50,20,.5);
}
html[data-skin="lux"] body::before{content:'';position:fixed;inset:0;z-index:-2;pointer-events:none;opacity:1;animation:none;
  background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600' viewBox='0 0 600 600'><defs><radialGradient id='g' cx='0' cy='0' r='600' gradientUnits='userSpaceOnUse'><stop offset='0' stop-color='white'/><stop offset='.55' stop-color='white' stop-opacity='.7'/><stop offset='1' stop-color='white' stop-opacity='0'/></radialGradient><mask id='k'><rect width='600' height='600' fill='url(%23g)'/></mask></defs><g mask='url(%23k)'><path d='M60.0 0.0 L570.0 0.0 M59.8 5.2 L567.8 49.7 M59.1 10.4 L561.3 99.0 M58.0 15.5 L550.6 147.5 M56.4 20.5 L535.6 195.0 M54.4 25.4 L516.6 240.9 M52.0 30.0 L493.6 285.0 M49.1 34.4 L466.9 326.9 M46.0 38.6 L436.6 366.4 M42.4 42.4 L403.1 403.1 M38.6 46.0 L366.4 436.6 M34.4 49.1 L326.9 466.9 M30.0 52.0 L285.0 493.6 M25.4 54.4 L240.9 516.6 M20.5 56.4 L195.0 535.6 M15.5 58.0 L147.5 550.6 M10.4 59.1 L99.0 561.3 M5.2 59.8 L49.7 567.8 M0.0 60.0 L0.0 570.0' fill='none' stroke='%23b8913a' stroke-width='.6' stroke-opacity='.42'/><path d='M90.0 0.0 A90 90 0 0 1 0.0 90.0 M150.0 0.0 A150 150 0 0 1 0.0 150.0 M215.0 0.0 A215 215 0 0 1 0.0 215.0 M285.0 0.0 A285 285 0 0 1 0.0 285.0 M360.0 0.0 A360 360 0 0 1 0.0 360.0 M440.0 0.0 A440 440 0 0 1 0.0 440.0 M520.0 0.0 A520 520 0 0 1 0.0 520.0' fill='none' stroke='%23b8913a' stroke-width='1.2' stroke-opacity='.5'/></g></svg>") no-repeat top left/min(46vw,520px) auto,url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600' viewBox='0 0 600 600'><defs><radialGradient id='g' cx='600' cy='600' r='600' gradientUnits='userSpaceOnUse'><stop offset='0' stop-color='white'/><stop offset='.55' stop-color='white' stop-opacity='.7'/><stop offset='1' stop-color='white' stop-opacity='0'/></radialGradient><mask id='k'><rect width='600' height='600' fill='url(%23g)'/></mask></defs><g mask='url(%23k)'><path d='M540.0 600.0 L30.0 600.0 M540.2 594.8 L32.2 550.3 M540.9 589.6 L38.7 501.0 M542.0 584.5 L49.4 452.5 M543.6 579.5 L64.4 405.0 M545.6 574.6 L83.4 359.1 M548.0 570.0 L106.4 315.0 M550.9 565.6 L133.1 273.1 M554.0 561.4 L163.4 233.6 M557.6 557.6 L196.9 196.9 M561.4 554.0 L233.6 163.4 M565.6 550.9 L273.1 133.1 M570.0 548.0 L315.0 106.4 M574.6 545.6 L359.1 83.4 M579.5 543.6 L405.0 64.4 M584.5 542.0 L452.5 49.4 M589.6 540.9 L501.0 38.7 M594.8 540.2 L550.3 32.2 M600.0 540.0 L600.0 30.0' fill='none' stroke='%23b8913a' stroke-width='.6' stroke-opacity='.42'/><path d='M510.0 600.0 A90 90 0 0 1 600.0 510.0 M450.0 600.0 A150 150 0 0 1 600.0 450.0 M385.0 600.0 A215 215 0 0 1 600.0 385.0 M315.0 600.0 A285 285 0 0 1 600.0 315.0 M240.0 600.0 A360 360 0 0 1 600.0 240.0 M160.0 600.0 A440 440 0 0 1 600.0 160.0 M80.0 600.0 A520 520 0 0 1 600.0 80.0' fill='none' stroke='%23b8913a' stroke-width='1.2' stroke-opacity='.5'/></g></svg>") no-repeat bottom right/min(40vw,440px) auto,url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='900' height='900'><filter id='m' x='0' y='0' width='100%' height='100%'><feTurbulence type='turbulence' baseFrequency='0.0035 0.009' numOctaves='5' seed='11' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 0.62  0 0 0 0 0.54  0 0 0 0 0.42  -5 0 0 0 1.05'/></filter><rect width='100%' height='100%' filter='url(%23m)' opacity='.28'/></svg>") repeat 0 0/900px 900px}
html[data-skin="lux"] body::after{content:'';position:fixed;inset:0;z-index:-1;pointer-events:none;opacity:.5;animation:none;background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .35  0 0 0 0 .28  0 0 0 0 .2  0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='.35'/></svg>") repeat 0 0/180px 180px}
html[data-skin="lux"] #lux-bg{background:radial-gradient(1200px 700px at 50% -10%,#fffaf2,transparent 70%),linear-gradient(180deg,#f8f3ea,#f3ebdf)}
html[data-skin="lux"] .lux-blob{filter:blur(70px);opacity:.6}
html[data-skin="lux"] .lux-blob.b1{width:520px;height:520px;top:-140px;right:-80px;background:#f3d9a4;--d:40px;animation:luxFloat1 26s ease-in-out infinite}
html[data-skin="lux"] .lux-blob.b2{width:460px;height:460px;bottom:-160px;left:-100px;background:#f2c9c0;--d:-35px;animation:luxFloat2 30s ease-in-out infinite}
html[data-skin="lux"] .lux-blob.b3{width:380px;height:380px;top:38%;left:30%;background:#e6dcf2;--d:25px;opacity:.45;animation:luxFloat3 34s ease-in-out infinite}
html[data-skin="lux"] .lux-blob.b4{width:300px;height:300px;top:12%;left:8%;background:#d9e8da;--d:-20px;opacity:.45;animation:luxFloat1 38s ease-in-out infinite reverse}
html[data-skin="lux"] .halo{width:112px;height:112px}
html[data-skin="lux"] .halo::before{inset:-9px;border:0;background:var(--k-conic);animation:spin 9s linear infinite;
  -webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 2px),#000 calc(100% - 1.5px));mask:radial-gradient(farthest-side,transparent calc(100% - 2px),#000 calc(100% - 1.5px))}
html[data-skin="lux"] .halo::after{background:radial-gradient(circle,rgba(243,217,164,.6),transparent 68%)}
html[data-skin="lux"] .brand{font:700 46px var(--k-fn);letter-spacing:12px;padding-left:12px;background:var(--k-foilT);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:luxShimmer 9s linear infinite;margin-top:14px}
html[data-skin="lux"] .subt{font:400 16px var(--k-fh)}
html[data-skin="lux"] .subt::after{content:'';display:block;width:64px;height:3px;margin:12px auto 8px;border-radius:3px;background:var(--k-grad);background-size:200% 100%;animation:luxShimmer 7s linear infinite}
html[data-skin="lux"] .card{position:relative;overflow:hidden;backdrop-filter:blur(20px) saturate(1.5);-webkit-backdrop-filter:blur(20px) saturate(1.5)}
html[data-skin="lux"] .card::before{content:'';position:absolute;inset:0 30px auto 30px;height:1px;padding:0;border-radius:0;opacity:1;-webkit-mask:none;mask:none;background:linear-gradient(90deg,transparent,rgba(184,145,58,.7),transparent)}
html[data-skin="lux"] .card h2{font-weight:700;font-size:20px}
html[data-skin="lux"] .card h2 .hic{border-radius:50%;background:linear-gradient(135deg,#fdf6e6,#f1e2bf)}
html[data-skin="lux"] .btn,html[data-skin="lux"] .cp{border-radius:999px}
html[data-skin="lux"] .btn:not(.ghost):hover{background:var(--k-grad)!important;background-size:220% 100%!important;color:#26221c!important}
html[data-skin="lux"] .uav{background:linear-gradient(135deg,#fdf6e6,#ecd7aa);color:#7d5a17;font-family:var(--k-fn);box-shadow:0 0 0 2px #fff,0 0 0 3.5px rgba(184,145,58,.6)}
html[data-skin="lux"] .uring .ulbl b{font-size:20px}
html[data-skin="lux"] .st .v{font-size:17px;font-weight:600}
html[data-skin="lux"] #skp button.on{background:#f1e7cf}

/* ── AURORA ── */
html[data-skin="aurora"] #lux-bg{background:linear-gradient(180deg,#f7f5ff,#eef3ff)}
html[data-skin="aurora"] .lux-blob{filter:blur(80px);opacity:.75}
html[data-skin="aurora"] .lux-blob.b1{width:620px;height:620px;top:-180px;right:-120px;background:#ffa6d8;--d:50px;animation:luxFloat1 22s ease-in-out infinite}
html[data-skin="aurora"] .lux-blob.b2{width:560px;height:560px;bottom:-200px;left:-120px;background:#9ec0ff;--d:-45px;animation:luxFloat2 26s ease-in-out infinite}
html[data-skin="aurora"] .lux-blob.b3{width:480px;height:480px;top:30%;left:35%;background:#c9b3ff;--d:30px;animation:luxFloat3 30s ease-in-out infinite}
html[data-skin="aurora"] .lux-blob.b4{width:380px;height:380px;top:6%;left:12%;background:#8ef0d6;--d:-28px;opacity:.6;animation:luxFloat1 34s ease-in-out infinite reverse}
html[data-skin="aurora"] body::after{content:'';position:fixed;inset:0;z-index:-1;pointer-events:none;opacity:.35;background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180'><filter id='n' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 .35  0 0 0 0 .28  0 0 0 0 .2  0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='.35'/></svg>") repeat 0 0/180px 180px}
html[data-skin="aurora"] .head{padding:34px 24px 26px;border-radius:32px;color:#fff;background:linear-gradient(120deg,#6d4cff 0%,#b44dff 40%,#ff5fa2 75%,#ffaa6b 100%);background-size:180% 180%;
  animation:gradShift 14s ease infinite;box-shadow:0 30px 60px -24px rgba(150,60,255,.6);position:relative;overflow:hidden}
html[data-skin="aurora"] .head::before{content:'';position:absolute;top:-160px;right:-80px;width:420px;height:420px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.35),transparent 65%);pointer-events:none}
html[data-skin="aurora"] .halo::before{background:conic-gradient(#fff,rgba(255,255,255,.2),#fff) border-box}
html[data-skin="aurora"] .halo::after{background:radial-gradient(circle,rgba(255,255,255,.45),transparent 68%)}
html[data-skin="aurora"] .halo img{box-shadow:0 0 0 4px rgba(255,255,255,.7),0 16px 30px -10px rgba(60,20,120,.6)}
html[data-skin="aurora"] .brand{font:800 40px var(--k-fn);color:#fff;background:none;-webkit-background-clip:border-box;background-clip:border-box;-webkit-text-fill-color:#fff;margin-top:12px;text-shadow:0 6px 20px rgba(60,20,120,.35)}
html[data-skin="aurora"] .subt{color:rgba(255,255,255,.88)}
html[data-skin="aurora"] .head .chip{background:rgba(255,255,255,.2);border-color:rgba(255,255,255,.45);color:#fff;backdrop-filter:blur(6px)}
html[data-skin="aurora"] .head .chip .icn{color:#fff}
html[data-skin="aurora"] .card{backdrop-filter:blur(18px) saturate(1.6);-webkit-backdrop-filter:blur(18px) saturate(1.6)}
html[data-skin="aurora"] .card h2{font-weight:900}
html[data-skin="aurora"] .card h2 .hic{border:0;border-radius:12px;color:#fff;background:var(--k-grad);box-shadow:0 8px 18px -6px rgba(140,70,255,.55)}
html[data-skin="aurora"] .btn,html[data-skin="aurora"] .cp{border-radius:16px}
html[data-skin="aurora"] .cl .ci{border:0;border-radius:12px;color:#fff;background:var(--cg,var(--k-grad))}
html[data-skin="aurora"] .cl:nth-child(6n+1){--cg:linear-gradient(135deg,#7b5cff,#c058ff)}
html[data-skin="aurora"] .cl:nth-child(6n+2){--cg:linear-gradient(135deg,#12c2a4,#5ce1c6)}
html[data-skin="aurora"] .cl:nth-child(6n+3){--cg:linear-gradient(135deg,#ff5fa2,#ff9a8b)}
html[data-skin="aurora"] .cl:nth-child(6n+4){--cg:linear-gradient(135deg,#3b82f6,#7cc4ff)}
html[data-skin="aurora"] .cl:nth-child(6n+5){--cg:linear-gradient(135deg,#ff9f43,#ffcf5c)}
html[data-skin="aurora"] .cl:nth-child(6n+6){--cg:linear-gradient(135deg,#a855f7,#ec4899)}
html[data-skin="aurora"] .cl:hover{translate:0 -3px}
html[data-skin="aurora"] .st .v{font-size:18px;background:var(--k-grad);-webkit-background-clip:text;background-clip:text;color:transparent}
html[data-skin="aurora"] .uav{border-radius:14px}

/* ── PERSIA ── */
html[data-skin="persia"] body::before{content:'';position:fixed;inset:0;z-index:-2;pointer-events:none;opacity:1;animation:none;background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'><g fill='none' stroke='%231d3577' stroke-width='.9' stroke-opacity='.10'><polygon points='50.0,20.0 56.9,33.4 71.2,28.8 66.6,43.1 80.0,50.0 66.6,56.9 71.2,71.2 56.9,66.6 50.0,80.0 43.1,66.6 28.8,71.2 33.4,56.9 20.0,50.0 33.4,43.1 28.8,28.8 43.1,33.4'/><polygon points='0.0,-30.0 6.9,-16.6 21.2,-21.2 16.6,-6.9 30.0,0.0 16.6,6.9 21.2,21.2 6.9,16.6 0.0,30.0 -6.9,16.6 -21.2,21.2 -16.6,6.9 -30.0,0.0 -16.6,-6.9 -21.2,-21.2 -6.9,-16.6'/><polygon points='100.0,-30.0 106.9,-16.6 121.2,-21.2 116.6,-6.9 130.0,0.0 116.6,6.9 121.2,21.2 106.9,16.6 100.0,30.0 93.1,16.6 78.8,21.2 83.4,6.9 70.0,0.0 83.4,-6.9 78.8,-21.2 93.1,-16.6'/><polygon points='0.0,70.0 6.9,83.4 21.2,78.8 16.6,93.1 30.0,100.0 16.6,106.9 21.2,121.2 6.9,116.6 0.0,130.0 -6.9,116.6 -21.2,121.2 -16.6,106.9 -30.0,100.0 -16.6,93.1 -21.2,78.8 -6.9,83.4'/><polygon points='100.0,70.0 106.9,83.4 121.2,78.8 116.6,93.1 130.0,100.0 116.6,106.9 121.2,121.2 106.9,116.6 100.0,130.0 93.1,116.6 78.8,121.2 83.4,106.9 70.0,100.0 83.4,93.1 78.8,78.8 93.1,83.4'/><polygon points='50.0,36.0 54.9,38.1 59.9,40.1 61.9,45.1 64.0,50.0 61.9,54.9 59.9,59.9 54.9,61.9 50.0,64.0 45.1,61.9 40.1,59.9 38.1,54.9 36.0,50.0 38.1,45.1 40.1,40.1 45.1,38.1'/><path d='M50 20 L50 0 M50 80 L50 100 M20 50 L0 50 M80 50 L100 50 M71 29 L100 0 M29 29 L0 0 M71 71 L100 100 M29 71 L0 100'/></g></svg>") repeat 0 0/132px 132px}
html[data-skin="persia"] body::after{content:'';position:fixed;inset:0;z-index:-1;pointer-events:none;animation:none;background:radial-gradient(ellipse at 50% 40%,transparent 40%,rgba(160,120,50,.12) 100%)}
html[data-skin="persia"] #lux-bg{background:linear-gradient(180deg,#faf5ea,#f3ead6)}
html[data-skin="persia"] .lux-blob{filter:blur(90px);opacity:.35}
html[data-skin="persia"] .lux-blob.b1{width:500px;height:500px;top:-160px;left:20%;background:#7fd6cf;--d:30px;animation:luxFloat1 30s ease-in-out infinite}
html[data-skin="persia"] .lux-blob.b2{width:460px;height:460px;bottom:-180px;left:-80px;background:#e8c27a;--d:-25px;animation:luxFloat2 34s ease-in-out infinite}
html[data-skin="persia"] .lux-blob.b3,html[data-skin="persia"] .lux-blob.b4{display:none}
html[data-skin="persia"] .head{max-width:520px;margin:0 auto 28px;padding:44px 26px 28px;border-radius:260px 260px 26px 26px;color:#fff;
  background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 100 100'><g fill='none' stroke='%23d4a24c' stroke-width='.9' stroke-opacity='.32'><polygon points='50.0,20.0 56.9,33.4 71.2,28.8 66.6,43.1 80.0,50.0 66.6,56.9 71.2,71.2 56.9,66.6 50.0,80.0 43.1,66.6 28.8,71.2 33.4,56.9 20.0,50.0 33.4,43.1 28.8,28.8 43.1,33.4'/><polygon points='0.0,-30.0 6.9,-16.6 21.2,-21.2 16.6,-6.9 30.0,0.0 16.6,6.9 21.2,21.2 6.9,16.6 0.0,30.0 -6.9,16.6 -21.2,21.2 -16.6,6.9 -30.0,0.0 -16.6,-6.9 -21.2,-21.2 -6.9,-16.6'/><polygon points='100.0,-30.0 106.9,-16.6 121.2,-21.2 116.6,-6.9 130.0,0.0 116.6,6.9 121.2,21.2 106.9,16.6 100.0,30.0 93.1,16.6 78.8,21.2 83.4,6.9 70.0,0.0 83.4,-6.9 78.8,-21.2 93.1,-16.6'/><polygon points='0.0,70.0 6.9,83.4 21.2,78.8 16.6,93.1 30.0,100.0 16.6,106.9 21.2,121.2 6.9,116.6 0.0,130.0 -6.9,116.6 -21.2,121.2 -16.6,106.9 -30.0,100.0 -16.6,93.1 -21.2,78.8 -6.9,83.4'/><polygon points='100.0,70.0 106.9,83.4 121.2,78.8 116.6,93.1 130.0,100.0 116.6,106.9 121.2,121.2 106.9,116.6 100.0,130.0 93.1,116.6 78.8,121.2 83.4,106.9 70.0,100.0 83.4,93.1 78.8,78.8 93.1,83.4'/><polygon points='50.0,36.0 54.9,38.1 59.9,40.1 61.9,45.1 64.0,50.0 61.9,54.9 59.9,59.9 54.9,61.9 50.0,64.0 45.1,61.9 40.1,59.9 38.1,54.9 36.0,50.0 38.1,45.1 40.1,40.1 45.1,38.1'/><path d='M50 20 L50 0 M50 80 L50 100 M20 50 L0 50 M80 50 L100 50 M71 29 L100 0 M29 29 L0 0 M71 71 L100 100 M29 71 L0 100'/></g></svg>") repeat center/110px 110px,linear-gradient(180deg,#22408a 0%,#172c63 70%,#122352 100%);
  box-shadow:inset 0 0 0 7px #1b336f,inset 0 0 0 8.5px #d4a24c,inset 0 0 0 13px #1b336f,inset 0 0 0 14px rgba(212,162,76,.45),0 30px 60px -22px rgba(20,40,94,.6)}
html[data-skin="persia"] .halo::before{inset:-9px;border:0;background:conic-gradient(#d4a24c,#f6d58e,#12a19b,#d4a24c);animation:spin 12s linear infinite;
  -webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 2.5px));mask:radial-gradient(farthest-side,transparent calc(100% - 3px),#000 calc(100% - 2.5px))}
html[data-skin="persia"] .halo::after{background:radial-gradient(circle,rgba(18,161,155,.45),transparent 68%)}
html[data-skin="persia"] .halo img{box-shadow:0 0 0 4px #172c63,0 0 30px rgba(18,161,155,.45)}
html[data-skin="persia"] .brand{font:400 44px var(--k-fh);letter-spacing:8px;padding-left:8px;color:#f6d58e;background:none;-webkit-background-clip:border-box;background-clip:border-box;-webkit-text-fill-color:#f6d58e;text-shadow:0 3px 0 #0f1d45;margin-top:12px}
html[data-skin="persia"] .subt{color:#9fe3dd}
html[data-skin="persia"] .subt::after{content:'';display:block;width:220px;height:14px;margin:10px auto 6px;background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='220' height='14' viewBox='0 0 220 14'><path d='M4 7 H84 M136 7 H216' stroke='%23c8963e' stroke-width='1.2'/><path d='M110 0 L117 7 L110 14 L103 7Z' fill='%2312a19b'/><path d='M96 7 L100 3 L104 7 L100 11Z M116 7 L120 3 L124 7 L120 11Z' fill='%23c8963e'/><circle cx='90' cy='7' r='1.6' fill='%23c8963e'/><circle cx='130' cy='7' r='1.6' fill='%23c8963e'/></svg>") no-repeat center/auto 14px}
html[data-skin="persia"] .head .chip{background:rgba(255,255,255,.1);border-color:rgba(212,162,76,.6);color:#f6e7c4}
html[data-skin="persia"] .head .chip .icn{color:#f6d58e}
html[data-skin="persia"] .card{position:relative;overflow:hidden;padding-top:32px}
html[data-skin="persia"] .card::before{content:'';position:absolute;inset:0 0 auto 0;height:9px;padding:0;border-radius:0;opacity:1;-webkit-mask:none;mask:none;background:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='18' height='9' viewBox='0 0 18 9'><rect width='18' height='9' fill='%231d3577'/><path d='M9 0 L13.5 4.5 L9 9 L4.5 4.5Z' fill='%2312a19b'/><circle cx='0' cy='4.5' r='1.6' fill='%23d4a24c'/><circle cx='18' cy='4.5' r='1.6' fill='%23d4a24c'/><circle cx='9' cy='4.5' r='1.1' fill='%23f6d58e'/></svg>") repeat-x 0 0/18px 9px}
html[data-skin="persia"] .card h2{font-weight:400;font-size:21px;color:#1d3577}
html[data-skin="persia"] .card h2 .hic,html[data-skin="persia"] .cl .ci{border:0;border-radius:0;color:#fff;background:linear-gradient(135deg,#14b0a8,#0e7f7c);clip-path:polygon(30% 0,70% 0,100% 30%,100% 70%,70% 100%,30% 100%,0 70%,0 30%)}
html[data-skin="persia"] .cl:nth-child(even) .ci{background:linear-gradient(135deg,#2a4ea3,#1d3577)}
html[data-skin="persia"] .ct{border-radius:40px 40px 12px 12px;padding-top:12px}
html[data-skin="persia"] .uav{border-radius:0;font-family:var(--k-fh);font-weight:400;background:linear-gradient(135deg,#14b0a8,#1d3577);clip-path:polygon(30% 0,70% 0,100% 30%,100% 70%,70% 100%,30% 100%,0 70%,0 30%)}
html[data-skin="persia"] .uring .ulbl b{color:#1d3577}
html[data-skin="persia"] .st .v{color:#1d3577}
html[data-skin="persia"] .btn,html[data-skin="persia"] .cp{border-radius:12px}

/* ── POP ── */
html[data-skin="pop"] body{background:radial-gradient(rgba(17,17,17,.16) 1.3px,transparent 1.6px) 0 0/22px 22px,#fff3d9!important}
html[data-skin="pop"] #lux-bg{background:transparent}
html[data-skin="pop"] .lux-blob{border:3px solid #111;box-shadow:6px 6px 0 #111;opacity:1}
html[data-skin="pop"] .lux-blob.b1{width:120px;height:120px;top:110px;left:-40px;background:#ffd23f;--d:26px;animation:luxFloat1 16s ease-in-out infinite}
html[data-skin="pop"] .lux-blob.b2{width:110px;height:110px;bottom:70px;right:-30px;border-radius:18px;background:#4d7cff;rotate:18deg;--d:-24px;animation:luxFloat2 19s ease-in-out infinite}
html[data-skin="pop"] .lux-blob.b3{width:90px;height:90px;top:46%;left:-36px;background:transparent;border-width:14px;border-color:#ff6b9a;box-shadow:none;--d:18px;animation:luxFloat3 22s ease-in-out infinite}
html[data-skin="pop"] .lux-blob.b4{width:120px;height:120px;top:12%;right:-46px;border:0;box-shadow:none;border-radius:0;background:#2ed47a;--d:-16px;
  clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%);animation:luxSpin 40s linear infinite}
html[data-skin="pop"] .head{padding:30px 22px 22px;border:3px solid #111;border-radius:22px;background:#ffd23f;box-shadow:8px 8px 0 #111;position:relative;perspective:none}
html[data-skin="pop"] .head::after{content:'SUB';position:absolute;top:-24px;left:26px;width:84px;height:84px;display:grid;place-items:center;font:700 16px var(--k-fn);color:#111;background:#ff8fb8;
  clip-path:polygon(50% 0,61% 13%,79% 7%,82% 25%,100% 30%,90% 46%,100% 62%,82% 69%,80% 88%,62% 82%,50% 100%,38% 82%,20% 88%,18% 69%,0 62%,10% 46%,0 30%,18% 25%,21% 7%,39% 13%);
  rotate:-12deg;animation:luxSpin 30s linear infinite}
html[data-skin="pop"] .halo::before{inset:-12px;border-radius:30% 70% 60% 40%/40% 40% 60% 60%;border:3px solid #111;background:#fff;animation:spin 14s linear infinite;-webkit-mask:none;mask:none;filter:none}
html[data-skin="pop"] .halo::after{display:none}
html[data-skin="pop"] .halo img{border:3px solid #111;box-shadow:none}
html[data-skin="pop"] .brand{font:700 54px var(--k-fn);color:#111;background:none;-webkit-background-clip:border-box;background-clip:border-box;-webkit-text-fill-color:#111;text-shadow:4px 4px 0 #ff6b9a;letter-spacing:6px;margin-top:16px}
html[data-skin="pop"] .subt{color:#111;font-weight:800}
html[data-skin="pop"] .chip{border:2.5px solid #111;background:#fff;color:#111;font-weight:800;box-shadow:2px 2px 0 #111}
html[data-skin="pop"] .card:hover{translate:-3px -3px}
html[data-skin="pop"] .card h2{font-weight:900}
html[data-skin="pop"] .card h2 .hic,html[data-skin="pop"] .cl .ci{border-radius:10px;background:#ffd23f;color:#111;border:2.5px solid #111;box-shadow:2px 2px 0 #111}
html[data-skin="pop"] .card h2 .ln{height:3px;background:#111;border-radius:3px}
html[data-skin="pop"] .st,html[data-skin="pop"] .ct,html[data-skin="pop"] .cl,html[data-skin="pop"] .tip,html[data-skin="pop"] .linkbox,html[data-skin="pop"] .lb,html[data-skin="pop"] .hint{border:2.5px solid #111;box-shadow:4px 4px 0 #111}
html[data-skin="pop"] .cl:nth-child(6n+1){background:#ffd23f}html[data-skin="pop"] .cl:nth-child(6n+2){background:#7ee0a5}html[data-skin="pop"] .cl:nth-child(6n+3){background:#ff9ec0}
html[data-skin="pop"] .cl:nth-child(6n+4){background:#8fb0ff}html[data-skin="pop"] .cl:nth-child(6n+5){background:#ffb27a}html[data-skin="pop"] .cl:nth-child(6n+6){background:#c6a8ff}
html[data-skin="pop"] .cl:nth-child(odd){rotate:-1deg}html[data-skin="pop"] .cl:nth-child(even){rotate:1deg}
html[data-skin="pop"] .cl:hover{rotate:0deg;translate:-2px -2px;background:#fff}
html[data-skin="pop"] .cl .ci{background:#fff}
html[data-skin="pop"] .ct .c2,html[data-skin="pop"] .st .v,html[data-skin="pop"] .tip b{font-weight:900}
html[data-skin="pop"] .st .v{font:700 20px var(--k-fn)}
html[data-skin="pop"] .pb{border:2.5px solid #111;height:12px;background:#fff}
html[data-skin="pop"] .pb i{background:#2ed47a;border-radius:0}
html[data-skin="pop"] .uring .bgc{stroke:#fff}
html[data-skin="pop"] .uav{border-radius:12px;background:#ffd23f;color:#111;border:2.5px solid #111;box-shadow:3px 3px 0 #111}
html[data-skin="pop"] .btn,html[data-skin="pop"] .cp{border-radius:12px}
html[data-skin="pop"] .btn:hover,html[data-skin="pop"] .cp:hover{translate:-2px -2px}
html[data-skin="pop"] .btn:active{translate:2px 2px;box-shadow:1px 1px 0 #111!important;transform:none}
html[data-skin="pop"] .cp{border:2px solid #111;box-shadow:2px 2px 0 #111}
html[data-skin="pop"] .stt,html[data-skin="pop"] .conns,html[data-skin="pop"] .badge{border:2px solid #111!important;font-weight:800}
html[data-skin="pop"] #toast{background:#111;color:#ffd23f;border:3px solid #ffd23f}

@media (max-width:600px){
 html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) body{padding:22px 12px 90px}
 html[data-skin="lux"] .brand{font-size:38px}
 html[data-skin="aurora"] .head{border-radius:26px}
 html[data-skin="persia"] .head{border-radius:200px 200px 22px 22px;padding:40px 16px 24px}
 html[data-skin="pop"] .head::after{width:64px;height:64px;font-size:13px;top:-18px;left:10px}
 html[data-skin="pop"] .brand{font-size:44px}
 html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .card{padding:18px}
 html[data-skin="persia"] .card{padding-top:28px}
}

/* .hic در GOD_CSS_SUB با !important رنگ می‌گیرد — بازنویسی */
html:is([data-skin="lux"],[data-skin="aurora"],[data-skin="persia"],[data-skin="pop"]) .card h2 .hic{background:var(--k-soft)!important;color:var(--k-acc-d)!important;border:1px solid var(--k-line2)!important;box-shadow:none!important}
html[data-skin="lux"] .card h2 .hic{border-radius:50%!important;background:linear-gradient(135deg,#fdf6e6,#f1e2bf)!important;color:#8a6a1f!important;border:1px solid rgba(184,145,58,.45)!important}
html[data-skin="aurora"] .card h2 .hic{border:0!important;color:#fff!important;background:var(--k-grad)!important;box-shadow:0 8px 18px -6px rgba(140,70,255,.55)!important}
html[data-skin="persia"] .card h2 .hic{border:0!important;color:#fff!important;background:linear-gradient(135deg,#14b0a8,#0e7f7c)!important}
html[data-skin="pop"] .card h2 .hic{background:#ffd23f!important;color:#111!important;border:2.5px solid #111!important;box-shadow:2px 2px 0 #111!important}
</style>
<script>try{var _sk=localStorage.getItem("god-skin"),_F={lux:["gh/rastikerdar/parastoo-font@v2.0.1/dist/font-face.css","npm/@fontsource/playfair-display@5/600.css","npm/@fontsource/playfair-display@5/700.css"],aurora:["npm/@fontsource/outfit@5/600.css","npm/@fontsource/outfit@5/800.css"],persia:["npm/@fontsource/lalezar@5/index.css"],pop:["npm/@fontsource/space-grotesk@5/700.css"]};if(_sk==="gold"||_F[_sk])document.documentElement.setAttribute("data-skin",_sk);if(_F[_sk]){_F[_sk].forEach(function(u){var l=document.createElement("link");l.rel="stylesheet";l.href="https://cdn.jsdelivr.net/"+u;document.head.appendChild(l);});}}catch(e){}</script>
<style id="god-css">${GOD_CSS_SUB}</style>
</head>
<body>

<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c1-3.6 3.9-5.6 7.5-5.6s6.5 2 7.5 5.6"/></symbol>
<symbol id="i-up" viewBox="0 0 24 24"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></symbol>
<symbol id="i-down" viewBox="0 0 24 24"><path d="M12 5v14M5.5 12.5 12 19l6.5-6.5"/></symbol>
<symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2.5"/></symbol>
<symbol id="i-zap" viewBox="0 0 24 24"><path d="M13 2.5 4.5 13.5h6L11 21.5l8.5-11h-6z"/></symbol>
<symbol id="i-copy" viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5.5 15h-.7A1.8 1.8 0 0 1 3 13.2V4.8A1.8 1.8 0 0 1 4.8 3h8.4A1.8 1.8 0 0 1 15 4.8v.7"/></symbol>
<symbol id="i-send" viewBox="0 0 24 24"><path d="M21 3.5 10.5 14"/><path d="M21 3.5 14.5 21l-4-7-7-4z"/></symbol>
<symbol id="i-link" viewBox="0 0 24 24"><path d="M10 13.5a4.5 4.5 0 0 0 6.4.4l2.8-2.8a4.5 4.5 0 0 0-6.4-6.4l-1.4 1.4"/><path d="M14 10.5a4.5 4.5 0 0 0-6.4-.4l-2.8 2.8a4.5 4.5 0 0 0 6.4 6.4l1.4-1.4"/></symbol>
<symbol id="i-qr" viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1"/><path d="M14 14h3.2v3.2H14zM20.5 20.5h-3.4M20.5 14v3.4"/></symbol>
<symbol id="i-sim" viewBox="0 0 24 24"><path d="M6 3h8.5L20 8.5V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><rect x="8.5" y="12" width="7" height="7" rx="1.4"/><path d="M10.7 15.4h.01M13.3 15.4h.01M10.7 17.6h.01M13.3 17.6h.01"/></symbol>
<symbol id="i-dl" viewBox="0 0 24 24"><path d="M12 3.5v12M6.5 10 12 15.5 17.5 10"/><path d="M4 19.5h16"/></symbol>
<symbol id="i-refresh" viewBox="0 0 24 24"><path d="M20 11.5A8 8 0 1 1 12 4a8 8 0 0 1 5.7 2.4L20 8.5"/><path d="M20 3.5v5h-5"/></symbol>
<symbol id="i-warn" viewBox="0 0 24 24"><path d="M12 3.5 2.5 20h19z"/><path d="M12 10v4.5M12 17.2h.01"/></symbol>
<symbol id="i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.6 2.3 3.9 5.1 3.9 8.5s-1.3 6.2-3.9 8.5c-2.6-2.3-3.9-5.1-3.9-8.5s1.3-6.2 3.9-8.5z"/></symbol>
<symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 2.8 4.5 5.6v5.2c0 4.6 3.1 8.3 7.5 10.4 4.4-2.1 7.5-5.8 7.5-10.4V5.6z"/></symbol>
<symbol id="i-gauge" viewBox="0 0 24 24"><path d="M4.5 19a9 9 0 1 1 15 0"/><path d="M12 14.5 15.5 9"/><circle cx="12" cy="14.5" r="1.6"/><path d="M5.5 15.5h.01M8.2 9h.01M15.8 9h.01"/></symbol>
<symbol id="i-bulb" viewBox="0 0 24 24"><path d="M9.5 18h5"/><path d="M10.2 21h3.6"/><path d="M12 3a6 6 0 0 1 3.6 10.8c-.7.55-1.1 1.2-1.1 2.2h-5c0-1-.4-1.65-1.1-2.2A6 6 0 0 1 12 3z"/></symbol>
<symbol id="i-fp" viewBox="0 0 24 24"><path d="M12 11.5v4.5"/><path d="M8.6 11a4.7 4.7 0 0 1 7.4-1.4c.6.6.9 1.4.9 2.3v2.3"/><path d="M5.4 9.4A8 8 0 0 1 20 12.6"/><path d="M5.1 12.8c.2 1.7.6 3.4 1.3 5"/><path d="M9 13.3c0-.7 0-1.4.1-2.1"/><path d="M15.3 20.2c.5-1.4.7-2.9.7-4.5"/></symbol>
<symbol id="i-cal" viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M8 3v4M16 3v4M3.5 10.5h17"/></symbol>
<symbol id="i-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.6h.01"/></symbol>
</defs></svg>
<div class="wrap">
  <div class="head" id="head3d">
    <div class="hwrap" id="hwrap"><div class="halo"><img src="${G}" alt="GOD"></div></div>
    <div class="brand">GOD</div>
    <div class="subt">صفحه اشتراک ${_k(245)} — GOD PANEL</div>
    <div id="chips"></div>
  </div>

  <div id="warnbox"></div>

  <div class="hint">برای اتصال: لینک اشتراک پایین را در نرم‌افزار (${_k(260)}، ${_k(249)}، ${_k(261)}، ${_k(250)} و…) وارد کنید یا لینک هر ${_k(245)} را جداگانه کپی و با QR اسکن کنید. اولین بار «به‌روزرسانی اشتراک» را در نرم‌افزار بزنید. اتصال از دامنه رسمی Cloudflare انجام می‌شود.</div>

  <div class="card" id="subcard">
    <h2><span class="hic"><svg class="icn"><use href="#i-link"/></svg></span>لینک اشتراک <span class="ln"></span></h2>
    <div class="lb"><code id="suburl" dir="ltr"></code><span class="cp" id="cp-sub"><svg class="icn"><use href="#i-copy"/></svg>کپی</span></div>
    <div class="acts">
      <button class="btn" id="copy-all"><svg class="icn"><use href="#i-copy"/></svg>کپی همه ${_k(245)}‌ها</button>
      <a class="btn ghost" id="dl-base64" download="god-sub.txt"><svg class="icn"><use href="#i-down"/></svg>دانلود فایل اشتراک</a>
      <button class="btn ghost" id="qr-sub"><svg class="icn"><use href="#i-qr"/></svg>QR اشتراک</button>
      <button class="btn ghost" id="btn-reload"><svg class="icn"><use href="#i-refresh"/></svg>بازآوری</button>
    </div>
    <div class="qrline hide" id="subqr"></div>
  </div>

  <div class="card">
    <h2><span class="hic"><svg class="icn"><use href="#i-info"/></svg></span>مشخصات فنی اشتراک <span class="ln"></span></h2>
    <div class="ctrow" style="margin-bottom:9px">
      <div class="ct"><div class="c1">پروتکل</div><div class="c2">${_k(246)}</div></div>
      <div class="ct"><div class="c1">انتقال</div><div class="c2">WebSocket</div></div>
      <div class="ct"><div class="c1">اثر انگشت</div><div class="c2" id="nt-fp">…</div></div>
      <div class="ct"><div class="c1">امنیت</div><div class="c2">TLS</div></div>
      <div class="ct"><div class="c1">پورت‌های TLS</div><div class="c2" id="nt-tls">…</div></div>
      <div class="ct"><div class="c1">پورت‌های ساده</div><div class="c2" id="nt-plain">…</div></div>
      <div class="ct"><div class="c1">مسیر</div><div class="c2" style="font-size:10px">/?ed=2048</div></div>
      <div class="ct"><div class="c1">Early Data</div><div class="c2">فعال</div></div>
      <div class="ct"><div class="c1">دامنه</div><div class="c2" style="font-size:9.5px" id="nt-host">…</div></div>
    </div>
    <div class="hint" style="margin-bottom:0" id="nt-upd">…</div>
  </div>

  <div class="card">
    <h2><span class="hic"><svg class="icn"><use href="#i-dl"/></svg></span>دانلود نرم‌افزارهای اتصال <span class="ln"></span></h2>
    <div class="clrow">
      <a class="cl" href="https://play.google.com/store/apps/details?id=com.${_k(254)}.ang" target="_blank" rel="noopener"><span class="ci"><svg class="icn"><use href="#i-dl"/></svg></span><span><span class="cn">${_k(248)}</span><span class="cp2" style="display:block">اندروید</span></span></a>
      <a class="cl" href="https://github.com/${_k(256)}/${_k(256)}-app/releases/latest" target="_blank" rel="noopener"><span class="ci"><svg class="icn"><use href="#i-dl"/></svg></span><span><span class="cn">${_k(249)}</span><span class="cp2" style="display:block">اندروید / iOS / PC</span></span></a>
      <a class="cl" href="https://github.com/MatsuriDayo/${_k(261)}ForAndroid/releases/latest" target="_blank" rel="noopener"><span class="ci"><svg class="icn"><use href="#i-dl"/></svg></span><span><span class="cn">${_k(261)}</span><span class="cp2" style="display:block">اندروید</span></span></a>
      <a class="cl" href="https://apps.apple.com/us/app/${_k(262)}/id6450534064" target="_blank" rel="noopener"><span class="ci"><svg class="icn"><use href="#i-dl"/></svg></span><span><span class="cn">${_k(250)}</span><span class="cp2" style="display:block">آیفون</span></span></a>
      <a class="cl" href="https://apps.apple.com/us/app/${_k(263)}/id6446822711" target="_blank" rel="noopener"><span class="ci"><svg class="icn"><use href="#i-dl"/></svg></span><span><span class="cn">${_k(255)}</span><span class="cp2" style="display:block">آیفون</span></span></a>
      <a class="cl" href="https://github.com/2dust/${_k(254)}N/releases/latest" target="_blank" rel="noopener"><span class="ci"><svg class="icn"><use href="#i-dl"/></svg></span><span><span class="cn">${_k(254)}N</span><span class="cp2" style="display:block">ویندوز</span></span></a>
    </div>
  </div>

  <div class="card">
    <h2><span class="hic"><svg class="icn"><use href="#i-gauge"/></svg></span>تست پینگ و بهینه‌سازی سرعت <span class="ln"></span></h2>
    <div class="pingrow">
      <div class="st" style="min-width:190px;flex:1">
        <div class="l"><svg class="icn"><use href="#i-zap"/></svg>تأخیر پاسخ سرور (زنده)</div>
        <div class="v" id="ping-val" style="font-size:16px">…</div>
        <div class="pb" style="margin-top:8px"><i id="ping-bar" style="width:4%"></i></div>
      </div>
      <button class="btn ghost" id="btn-ping" style="flex-shrink:0"><svg class="icn"><use href="#i-refresh"/></svg>تست مجدد پینگ</button>
    </div>
    <div class="tips">
      <div class="tip"><svg class="icn"><use href="#i-bulb"/></svg><span>پورت‌های <b>۴۴۳</b> و <b>۲۰۵۳</b> (TLS) معمولاً بهترین پایداری و سرعت را دارند؛ اگر یک پورت کند بود، ${_k(245)} پورت دیگری را امتحان کنید.</span></div>
      <div class="tip"><svg class="icn"><use href="#i-bulb"/></svg><span>در نرم‌افزار اتصال، گزینه <b>Mux</b> را خاموش نگه دارید — این سرور از Mux پشتیبانی نمی‌کند و روشن‌بودنش سرعت را کم می‌کند.</span></div>
      <div class="tip"><svg class="icn"><use href="#i-bulb"/></svg><span>در ساعت‌های شلوغ شبکه (۲۱ تا ۲۴)، اگر سرعت کم شد، یک بار اشتراک را <b>به‌روزرسانی</b> کنید یا ${_k(245)} بدون TLS (پورت ۸۰) را تست کنید.</span></div>
      <div class="tip"><svg class="icn"><use href="#i-bulb"/></svg><span>اگر هیچ‌کدام جواب نداد، از <b>پشتیبانی تلگرام</b> بخواهید اپراتور سیم‌کارت شما را روی ${_k(245)} ثبت کند.</span></div>
    </div>
  </div>

  <div id="users"></div>

  <div class="foot">
    <div><img class="flogo" src="${G}" alt=""><a id="tg-link" class="flink" href="#" target="_blank"><svg class="icn"><use href="#i-send"/></svg>کانال تلگرام</a></div>
    <div>GOD PANEL — ساخته‌شده روی Cloudflare Workers</div>
  </div>
</div>

<div class="mask hide" id="mask"><div class="qbox" id="qbox"></div></div>
<div id="toast" class="hide"></div>

<script>${QR_LIB}

// multibyte support
!function() {

  qrcode.stringToBytesFuncs['UTF-8'] = function(s) {
    // http://stackoverflow.com/questions/18729405/how-to-convert-utf8-string-to-byte-array
    function toUTF8Array(str) {
      var utf8 = [];
      for (var i=0; i < str.length; i++) {
        var charcode = str.charCodeAt(i);
        if (charcode < 0x80) utf8.push(charcode);
        else if (charcode < 0x800) {
          utf8.push(0xc0 | (charcode >> 6),
              0x80 | (charcode & 0x3f));
        }
        else if (charcode < 0xd800 || charcode >= 0xe000) {
          utf8.push(0xe0 | (charcode >> 12),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
        // surrogate pair
        else {
          i++;
          // UTF-16 encodes 0x10000-0x10FFFF by
          // subtracting 0x10000 and splitting the
          // 20 bits of 0x0-0xFFFFF into two halves
          charcode = 0x10000 + (((charcode & 0x3ff)<<10)
            | (str.charCodeAt(i) & 0x3ff));
          utf8.push(0xf0 | (charcode >>18),
              0x80 | ((charcode>>12) & 0x3f),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
      }
      return utf8;
    }
    return toUTF8Array(s);
  };

}();

(function (factory) {
  if (typeof define === 'function' && define.amd) {
      define([], factory);
  } else if (typeof exports === 'object') {
      module.exports = factory();
  }
}(function () {
    return qrcode;
}));
</script>
<script>
var D = __SUBDATA__;
function $(i){return document.getElementById(i)}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function fmtB(n){n=+n||0;var u=['B','KB','MB','GB','TB','PB'],i=0;while(Math.abs(n)>=1024&&i<u.length-1){n/=1024;i++}return (i===0?n:n.toFixed(2))+' '+u[i]}
function faN(n){try{return (+n||0).toLocaleString('fa-IR')}catch(e){return String(n)}}
var tT;
function toast(m){var t=$('toast');t.textContent=m;t.classList.remove('hide');clearTimeout(tT);tT=setTimeout(function(){t.classList.add('hide')},2400)}
function copy(txt,msg){
  var fb=function(){var ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(e){}document.body.removeChild(ta)};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(function(){toast(msg||'کپی شد')},function(){fb();toast(msg||'کپی شد')});
  else{fb();toast(msg||'کپی شد')}
}
function makeQr(uri,el){
  try{var qr=qrcode(0,'M');qr.addData(uri);qr.make();el.innerHTML=qr.createSvgTag(4,2)}
  catch(e){el.textContent='QR error'}
}
function leftOf(ts){if(!ts)return '∞';var ms=ts-Date.now();if(ms<=0)return 'منقضی شده';
 var s=Math.floor(ms/1000),d=Math.floor(s/86400),h=Math.floor((s%86400)/3600),m=Math.floor((s%3600)/60),ss=s%60;var o=[];
 if(d)o.push(faN(d)+' روز');if(h)o.push(faN(h)+' ساعت');if(m&&!d)o.push(faN(m)+' دقیقه');if(!d&&!h&&ss)o.push(faN(ss)+' ثانیه');
 return o.length?o.join(' و '):'کمتر از یک دقیقه'}


var multi = D.users.length > 1;
var allLinks = [];
D.users.forEach(function(g){ g.links.forEach(function(l){ allLinks.push(l.uri) }) });

var subUrl = location.origin + location.pathname + location.search.replace('&web=1','');
$('suburl').textContent = subUrl;
$('cp-sub').onclick = function(){ copy(subUrl,'لینک اشتراک کپی شد') };
$('copy-all').onclick = function(){ copy(allLinks.join('\\n'),'همه ${_k(245)}‌ها کپی شد ('+allLinks.length+' عدد)') };
$('dl-base64').href = subUrl + '&raw=0';
$('qr-sub').onclick = function(){ var q=$('subqr'); q.classList.remove('hide'); makeQr(subUrl,q); };
$('btn-reload').onclick = function(){ location.reload() };
$('tg-link').href = D.telegram || '#';

/* مشخصات فنی اشتراک */
(function(){
  var tl=$('nt-tls'),pl=$('nt-plain');
  if(tl)tl.textContent=faN(D.tlsCount||0)+' پورت';
  if(pl)pl.textContent=faN(D.plainCount||0)+' پورت';
  var nh=$('nt-host');if(nh)nh.textContent=D.host||'';
  var up='';
  try{up=new Date(D.generatedAt).toLocaleString('fa-IR')}catch(e){}
  var nu=$('nt-upd');
  if(nu)nu.innerHTML='این صفحه وضعیت لحظه‌ای مصرف و اعتبار شما را نشان می‌دهد و با هر بار باز شدن تازه می‌شود. آخرین به‌روزرسانی: <b>'+up+'</b> — نسخه پنل: <b>'+esc(D.version||'')+'</b>';
})();

/* تست پینگ زنده به سرور */
function pingTest(){
  var el=$('ping-val');if(!el)return;
  el.textContent='در حال تست…';el.style.color='';
  var t0=performance.now();
  fetch('/health?_p='+Date.now(),{cache:'no-store'}).then(function(){
    var ms=Math.max(1,Math.round(performance.now()-t0));
    el.textContent=faN(ms)+' میلی‌ثانیه';
    el.style.color=ms<250?'#2fd98a':(ms<700?'#ffb020':'#ff5470');
    var bar=$('ping-bar');if(bar)bar.style.width=Math.max(4,Math.min(100,Math.round(100-ms/14)))+'%';
  }).catch(function(){el.textContent='ناموفق';el.style.color='#ff5470'});
}
$('btn-ping').onclick=pingTest;pingTest();

/* ساعت زنده و تاریخ شمسی */
function tickClock(){
  var s;try{s=new Date().toLocaleTimeString('fa-IR',{hour:'2-digit',minute:'2-digit',second:'2-digit'})}catch(e){s=new Date().toTimeString().slice(0,8)}
  var c=$('live-clock');if(c)c.textContent=s;
  var ds='';
  try{ds=new Date().toLocaleDateString('fa-IR',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}catch(e){}
  if(ds&&ds!==tickClock.__d){tickClock.__d=ds;document.querySelectorAll('[data-fadate]').forEach(function(el){el.textContent=ds})}
}
setInterval(tickClock,1000);tickClock();

/* چیپ‌های بالای صفحه */
var chips = $('chips');
var upd = '—';
try{upd=new Date(D.generatedAt).toLocaleTimeString('fa-IR',{hour:'2-digit',minute:'2-digit'})}catch(e){}
if (multi) chips.innerHTML += '<span class="chip"><svg class="icn"><use href="#i-user"></use></svg>'+faN(D.users.length)+' کاربر</span>';
chips.innerHTML += '<span class="chip"><svg class="icn"><use href="#i-cal"></use></svg><span data-fadate>—</span></span>'
 + '<span class="chip"><svg class="icn"><use href="#i-link"></use></svg>'+faN(allLinks.length)+' ${_k(245)}</span>'
 + '<span class="chip"><svg class="icn"><use href="#i-globe"></use></svg><span dir="ltr">'+esc(D.host||'')+'</span></span>'
 + '<span class="chip"><svg class="icn"><use href="#i-clock"></use></svg>ساعت سرور: <span id="live-clock" dir="ltr">--:--:--</span></span>'
 + '<span class="chip clk" id="chip-reload" title="بازآوری صفحه"><svg class="icn"><use href="#i-refresh"></use></svg>به‌روزرسانی: '+upd+'</span>';
$('chip-reload').onclick=function(){location.reload()};
tickClock();

/* شمارش معکوس زنده */
var CD = [];
function tickCd(){
  var now = Date.now();
  CD.forEach(function(o){
    if(!o.el)return;
    var ms=(+o.exp||0)-now;
    if(o.hold){o.el.textContent='از اولین اتصال';o.el.style.color='';return}
    if(!o.exp){o.el.textContent='∞';return}
    if(ms<=0){o.el.textContent='منقضی شده';o.el.style.color='#ffb020';return}
    o.el.textContent=leftOf(+o.exp);
  });
}
setInterval(tickCd,1000);

var OPN = D.operators || {};
var FPS = D.fingerprints || {};
function opFa(id){ return (OPN[id]||{}).fa || ''; }
function fpFa(id){ return (FPS[id||'chrome']||{}).fa || (id||'chrome'); }
var nf=$('nt-fp');if(nf)nf.textContent=fpFa((D.users&&D.users[0]||{}).fp);
function statusOf(g){
  var total=(g.up||0)+(g.down||0);
  if (g.expiry && Date.now()>=g.expiry) return ['exp','منقضی شده'];
  if (g.quota>0 && total>=g.quota) return ['exp','اتمام حجم'];
  return ['on','فعال'];
}

/* هشدار انقضا / اتمام حجم */
(function(){
  var bad=D.users.filter(function(g){return statusOf(g)[0]==='exp'});
  if(!bad.length)return;
  var w=$('warnbox');
  var names=bad.map(function(g){return esc(g.name)}).join('، ');
  w.innerHTML='<div class="warnb"><svg class="icn"><use href="#i-warn"></use></svg><span><b>هشدار:</b> اشتراک '+names+' منقضی شده یا حجم آن به پایان رسیده است. برای تمدید با <a href="'+esc(D.telegram||'#')+'" target="_blank">پشتیبانی تلگرام</a> در تماس باشید.</span></div>';
})();

/* کارت هر کاربر */
var box = $('users');
var CIRC = 2*Math.PI*37;
D.users.forEach(function(g, gi){
  var pct = g.quota ? Math.min(100, Math.round((g.up+g.down)*100/g.quota)) : 0;
  var stt = statusOf(g);
  var c = document.createElement('div'); c.className = 'card';
  var h = '<h2><span class="hic"><svg class="icn"><use href="#i-user"></use></svg></span><span class="uhead"><span class="uav">'+esc((g.name[0]||'?').toUpperCase())+'</span><span class="un">'+(multi?esc(g.name):'${_k(245)}‌های شما')+'</span></span> <span class="ln"></span><span class="conns'+((g.conns||0)>0?' on':'')+'" id="conns-'+gi+'" title="افراد آنلاین (بر اساس IP یکتا)"><i></i>متصل: '+faN(g.conns||0)+' / '+faN(g.maxConn||10)+'</span><span class="stt '+stt[0]+'">'+stt[1]+'</span><span class="badge">'+faN(g.links.length)+' لینک</span></h2>';
  if (g.operator && opFa(g.operator)) h += '<div style="margin:-4px 0 12px"><span class="chip" style="color:#93c5fd;border-color:rgba(124,58,237,.5)"><svg class="icn"><use href="#i-sim"></use></svg>مخصوص سیم‌کارت '+esc(opFa(g.operator))+'</span></div>';
  h += '<div class="ucard-top">';
  h += '<div class="uring"><svg viewBox="0 0 96 96"><defs><linearGradient id="rg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2563eb"/><stop offset="1" stop-color="#19c8ff"/></linearGradient></defs><circle class="bgc" cx="48" cy="48" r="37"/><circle class="fgc" id="ring-'+gi+'" cx="48" cy="48" r="37" stroke-dasharray="'+CIRC.toFixed(1)+'" stroke-dashoffset="'+CIRC.toFixed(1)+'"/></svg><div class="ulbl"><div><b id="ringp-'+gi+'">'+(g.quota?faN(pct)+'٪':'∞')+'</b><span>مصرف</span></div></div></div>';
  h += '<div class="ustats"><div class="strow" style="margin-bottom:0">';
  h += '<div class="st"><div class="l"><svg class="icn"><use href="#i-up"></use></svg>آپلود</div><div class="v" style="color:#7ee2b8">'+fmtB(g.up)+'</div></div>';
  h += '<div class="st"><div class="l"><svg class="icn"><use href="#i-down"></use></svg>دانلود</div><div class="v" style="color:#7db4ff">'+fmtB(g.down)+'</div></div>';
  h += '<div class="st"><div class="l">حجم کل</div><div class="v">'+(g.quota?fmtB(g.quota):'∞ نامحدود')+'</div></div>';
  h += '<div class="st"><div class="l">حجم باقی‌مانده</div><div class="v">'+(g.quota?fmtB(Math.max(0,g.quota-g.up-g.down)):'∞')+'</div></div>';
  h += '</div></div></div>';
  if (g.quota) h += '<div class="pb"><i style="width:'+pct+'%"></i></div><div style="font-size:10.5px;color:var(--mut);margin-bottom:11px">'+faN(pct)+'٪ مصرف شده از '+fmtB(g.quota)+'</div>';
  h += '<div class="strow"><div class="st" style="min-width:180px"><div class="l"><svg class="icn"><use href="#i-clock"></use></svg>زمان باقی‌مانده (زنده)</div><div class="v" style="font-size:13px" data-cd="'+(g.expiry||0)+'">'+leftOf(g.expiry)+'</div></div>' +
       (g.speed?'<div class="st"><div class="l"><svg class="icn"><use href="#i-zap"></use></svg>محدودیت سرعت</div><div class="v">'+faN(g.speed)+' Mb/s</div></div>':'') + '</div>';

  h += '<div id="links-'+gi+'"></div>';
  c.innerHTML = h;
  var ring=c.querySelector('#ring-'+gi);
  if(ring){var off=CIRC-(CIRC*(g.quota?pct:0)/100);if(!g.quota&&pct===0)off=CIRC;ring.setAttribute('stroke-dashoffset',String(off));}
  CD.push({el:c.querySelector('[data-cd]'),exp:g.expiry||0,hold:g.holdMs||0});
  var lk = c.querySelector('#links-'+gi);
  var EXLBL = (function(){ var FAN={de:'آلمان',fr:'فرانسه',ch:'سوئیس',nl:'هلند',se:'سوئد',fi:'فنلاند',it:'ایتالیا',tr:'ترکیه',gb:'انگلیس',uk:'انگلیس',us:'آمریکا',au:'استرالیا',ca:'کانادا',es:'اسپانیا',at:'اتریش',pl:'لهستان',ru:'روسیه',jp:'ژاپن',sg:'سینگاپور',br:'برزیل',in:'هند',ae:'امارات'}; var o=[],seen={}; (g.links||[]).forEach(function(l){ var m2=/-EX-([^#]+)/.exec(l.tag||''); if(!m2) return; var v=''; try{v=decodeURIComponent(m2[1]);}catch(e){v=m2[1];} var m3=/^(.+?)([A-Z]{2})(?:-\d)?$/.exec(v); if(m3&&m3[1]){ var cc=m3[2].toLowerCase(); v=(FAN[cc]?FAN[cc]:m3[2]); } if(!seen[v]){seen[v]=1;o.push(v);} }); return o.length?' — '+o.join(' ، '):''; })();
  var lastKind = null;
  g.links.forEach(function(l){
    /* سرگروه هر ${_k(245)}: IP = اتصال مستقیم به آی‌پی کلادفلر، EX = خروجی مشخص، بقیه = اصلی */
    var kind = l.tag.indexOf('-IP-') > 0 ? 'ip' : (l.tag.indexOf('-EX-') > 0 ? 'ex' : 'main');
    if (kind !== lastKind) {
      var hd = document.createElement('div');
      var ktxt = kind === 'ip' ? 'اتصال مستقیم IP — برای وقتی دامنه باز نمی‌شود (سامسونگ/وای‌فای)' : (kind === 'ex' ? 'خروجی‌های اختصاصی' + EXLBL + ' — هر کانفیگ فقط از خروجی خودش برای سایت‌های پشت کلادفلر؛ بقیهٔ سایت‌ها خودکار از مسیر اصلی وصل می‌شوند' : '${_k(245)}‌های اصلی');
      var kcl = kind === 'ip' ? 'k-ip' : (kind === 'ex' ? 'k-ex' : '');
      hd.className = 'ltag ' + kcl;
      hd.innerHTML = '<span class="kind">' + (kind === 'ip' ? 'IP' : (kind === 'ex' ? 'EX' : 'اصلی')) + '</span><span>' + ktxt + '</span><span class="lbar"></span>';
      lk.appendChild(hd);
      lastKind = kind;
    }
    var d = document.createElement('div'); d.className='lb';
    d.innerHTML = '<code dir="ltr"></code>';
    d.querySelector('code').textContent = l.uri;
    var b1=document.createElement('span');b1.className='cp';b1.innerHTML='<svg class="icn"><use href="#i-qr"></use></svg>QR';
    b1.onclick=function(){
      var q=$('qbox');q.innerHTML='';
      makeQr(l.uri,q);
      $('mask').classList.remove('hide');
    };
    var b2=document.createElement('span');b2.className='cp';b2.innerHTML='<svg class="icn"><use href="#i-copy"></use></svg>کپی';
    b2.onclick=function(){copy(l.uri,'لینک کپی شد')};
    d.appendChild(b1);d.appendChild(b2);
    lk.appendChild(d);
  });
  box.appendChild(c);
});
tickCd();

/* ---------- بخش وارپ و وارپ پرو (فقط دانلود فایل) ---------- */
if (D.warp && D.warp.on) {
  var wbox = $('users');
  var wcard = document.createElement('div'); wcard.className = 'card';
  var wh = '<h2><span class="hic"><svg class="icn"><use href="#i-globe"></use></svg></span>وارپ کلادفلر <span class="ln"></span><span class="badge">WARP</span>' + (D.warp.pro ? '<span class="badge">Pro</span>' : '') + '</h2>';
  wh += '<div style="font-size:11.5px;color:var(--mut);margin-bottom:2px">زیپ مربوطه را دانلود کنید، فایل‌های داخل آن را در اپ WireGuard / Amnezia / NekoBox / Hiddify ایمپورت کنید. چند اندپوینت داخل هر زیپ هست؛ اگر یکی وصل نشد فایل بعدی را امتحان کنید.</div>';
  wcard.innerHTML = wh;
  function wsecDom(kindTxt, desc) {
    var w = document.createElement('div');
    w.innerHTML = '<div class="ltag"><span class="kind">' + kindTxt + '</span><span>' + desc + '</span><span class="lbar"></span></div>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;margin:9px 0 2px">' +
      '<a class="btn ghost" download href="' + sec_zip + '"><svg class="icn"><use href="#i-down"></use></svg>' + sec_lbl + '</a></div>';
    return w;
  }
  var wcl = D.warp.cats && D.warp.cats.length ? D.warp.cats : [];
  if (wcl.length > 1 || (wcl.length === 1 && wcl[0].name !== 'عمومی')) {
    var wnote = document.createElement('div');
    wnote.style.cssText = 'font-size:11.5px;color:var(--mut);margin:6px 0 2px';
    wnote.textContent = 'دستهٔ مربوط به اپراتور/اینترنت خودتان را دانلود کنید.' + (D.warp.pro ? ' زیپ Pro (نویز) فقط برای Amnezia/NekoBox/Streisand/Hiddify.' : '');
    wcard.appendChild(wnote);
    wcl.forEach(function (wc) {
      var w = document.createElement('div');
      var wh2 = '<div class="ltag"><span class="kind">WARP</span><span class="wcn"></span><span class="lbar"></span></div><div style="display:flex;gap:8px;flex-wrap:wrap;margin:9px 0 2px">';
      wh2 += '<a class="btn ghost" download href="' + wc.zip + '"><svg class="icn"><use href="#i-down"></use></svg>زیپ وایرگارد</a>';
      if (D.warp.pro) wh2 += '<a class="btn ghost" download href="' + wc.zipPro + '"><svg class="icn"><use href="#i-down"></use></svg>زیپ Pro (نویز)</a>';
      w.innerHTML = wh2 + '</div>';
      w.querySelector('.wcn').textContent = 'دستهٔ «' + wc.name + '»';
      wcard.appendChild(w);
    });
  } else {
  var sec_zip = D.warp.zip, sec_lbl = 'دانلود زیپ وایرگارد (فایل conf)';
  var s1 = wsecDom('WARP', 'وایرگارد عادی — برای همهٔ کلاینت‌های استاندارد');
  wcard.appendChild(s1);
  if (D.warp.pro) {
    sec_zip = D.warp.zipPro; sec_lbl = 'دانلود زیپ Pro (conf آمزیا + JSON ایکس‌ری)';
    var s2 = wsecDom('WARP-Pro', 'نویز AmneziaWG — فقط کلاینت‌های Amnezia/NekoBox/Streisand/Hiddify');
    wcard.appendChild(s2);
  }
  }
  wbox.appendChild(wcard);
}

/* ---------- متصلین زنده (تازه‌سازی هر ۳۰ ثانیه) و ${_k(244)} تلگرام ---------- */
(function(){
  var tk='';
  try{ tk=new URLSearchParams(location.search).get('token')||'' }catch(e){}
  if(!tk) return;
  function tickLive(){
    fetch('/sub?token='+encodeURIComponent(tk)+'&live=1',{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){
      if(!j||!j.live)return;
      D.users.forEach(function(g,gi){
        var el=document.getElementById('conns-'+gi); if(!el)return;
        var v=(j.live[g.name]||{}).conns||0;
        el.className='conns'+(v>0?' on':'');
        el.innerHTML='<i></i>متصل: '+faN(v)+' / '+faN((j.live[g.name]||{}).maxConn||5);
      });
    }).catch(function(){});
  }
  setInterval(tickLive,30000); setTimeout(tickLive,4000);
  /* ریپل دکمه‌ها */
  document.addEventListener('pointerdown',function(e){
    var b=e.target&&e.target.closest?e.target.closest('.btn,.cp'):null; if(!b)return;
    try{
      var r=b.getBoundingClientRect(); var s=document.createElement('span'); s.className='ripple';
      var d=Math.max(r.width,r.height); s.style.width=s.style.height=d+'px';
      s.style.left=(e.clientX-r.left-d/2)+'px'; s.style.top=(e.clientY-r.top-d/2)+'px';
      b.appendChild(s); setTimeout(function(){s.remove()},700);
    }catch(err){}
  },{passive:true});

})();

$('mask').onclick = function(){ this.classList.add('hide') };
</script>
<script id="god-banner">
(function(){
  function show(j){
    var a=j&&j.announce&&j.announce.on?j.announce.text:'', m=j&&j.maint&&j.maint.on?j.maint.text:'';
    var el=document.getElementById('god-banner-bar'), txt=m||a;
    if(!txt){ if(el) el.remove(); return; }
    if(!el){ el=document.createElement('div'); el.id='god-banner-bar'; document.body.insertBefore(el,document.body.firstChild); }
    el.className=m?'maint':''; el.textContent=(m?'🛠 ':'📣 ')+txt;
  }
  function poll(){ fetch('/_my/banner').then(function(r){return r.json();}).then(show).catch(function(){}); }
  setTimeout(poll,800); setInterval(poll,60000);
})();

</script>
<script>
(function(){
  var R=document.documentElement, bg=null, raf=0, J='https://cdn.jsdelivr.net/';
  var F={
    lux:['gh/rastikerdar/parastoo-font@v2.0.1/dist/font-face.css','npm/@fontsource/playfair-display@5/600.css','npm/@fontsource/playfair-display@5/700.css'],
    aurora:['npm/@fontsource/outfit@5/600.css','npm/@fontsource/outfit@5/800.css'],
    persia:['npm/@fontsource/lalezar@5/index.css'],
    pop:['npm/@fontsource/space-grotesk@5/700.css']
  };
  var LIST=[['purple','بنفش · مشکی · طلایی','conic-gradient(#7c3aed,#d6b03e,#7c3aed)'],['gold','مشکی · طلایی','conic-gradient(#111,#d4af37,#111)'],
    ['lux','مروارید · طلا','conic-gradient(#f6f0e6,#c9a24a,#f2c9c0,#f6f0e6)'],['aurora','آئورا · شیشهٔ رنگین','conic-gradient(#7b5cff,#ff5fa2,#5ce1c6,#7b5cff)'],
    ['persia','فیروزه · کاشی ایرانی','conic-gradient(#1d3577,#12a19b,#d4a24c,#1d3577)'],['pop','پاپ · نئوبروتال','conic-gradient(#ffd23f,#ff6b9a,#4d7cff,#2ed47a,#ffd23f)']];
  var reduce=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  function fonts(k){ (F[k]||[]).forEach(function(u){ var h=J+u; if(document.querySelector('link[href="'+h+'"]')) return;
    var l=document.createElement('link'); l.rel='stylesheet'; l.href=h; document.head.appendChild(l); }); }
  function onMove(e){ if(raf||!bg) return; raf=requestAnimationFrame(function(){ raf=0; if(!bg) return;
    bg.style.setProperty('--px',((e.clientX/innerWidth)-0.5).toFixed(3)); bg.style.setProperty('--py',((e.clientY/innerHeight)-0.5).toFixed(3)); }); }
  function startBg(){ if(bg) return; bg=document.createElement('div'); bg.id='lux-bg';
    bg.innerHTML='<i class="lux-blob b1"></i><i class="lux-blob b2"></i><i class="lux-blob b3"></i><i class="lux-blob b4"></i>';
    document.body.insertBefore(bg,document.body.firstChild); if(!reduce) addEventListener('pointermove',onMove,{passive:true}); }
  function stopBg(){ removeEventListener('pointermove',onMove); if(bg){ bg.remove(); bg=null; } }
  function cur(){ return R.getAttribute('data-skin')||'purple'; }
  function apply(k){
    if(k==='purple') R.removeAttribute('data-skin'); else R.setAttribute('data-skin',k);
    try{ localStorage.setItem('god-skin',k); }catch(x){}
    if(F[k]){ fonts(k); startBg(); } else stopBg();
    mark();
  }
  var pop=document.createElement('div'); pop.id='skp';
  var h='<div class="t">ظاهر صفحه</div>';
  LIST.forEach(function(s){ h+='<button type="button" data-k="'+s[0]+'"><s style="background:'+s[2]+'"></s>'+s[1]+'</button>'; });
  pop.innerHTML=h;
  var btn=document.createElement('button'); btn.id='skp-btn'; btn.type='button'; btn.title='تغییر ظاهر';
  btn.innerHTML='<i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="13.5" cy="6.5" r="1.5"/><circle cx="17.5" cy="10.5" r="1.5"/><circle cx="8.5" cy="7.5" r="1.5"/><circle cx="6.5" cy="12.5" r="1.5"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.9 0 1.7-.8 1.7-1.7 0-.4-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.8-1.7 1.7-1.7H17c2.8 0 5-2.2 5-5C22 6 17.5 2 12 2z"/></svg></i>';
  function mark(){ var k=cur(); pop.querySelectorAll('button').forEach(function(b){ b.classList.toggle('on',b.getAttribute('data-k')===k); }); }
  btn.onclick=function(e){ e.stopPropagation(); pop.classList.toggle('on'); mark(); };
  pop.onclick=function(e){ e.stopPropagation(); var b=e.target.closest('button'); if(!b) return; apply(b.getAttribute('data-k')); setTimeout(function(){ pop.classList.remove('on'); },180); };
  document.addEventListener('click',function(){ pop.classList.remove('on'); });
  document.body.appendChild(pop); document.body.appendChild(btn);
  if(F[cur()]) startBg();
  mark();
})();
</script>
</body>
</html>`;
var yt = null;
var ge = 0;
var et = null;
var Rt = 0;
var ga = 45000;
var an = 45000;
var Ne = [443, 2053, 2083, 2087, 2096, 8443, 2054, 2084];
var Oe = [80, 8080, 8880, 2052, 2082, 2086, 2095, 8081];
function Ht(a2474, a2475) {
  if (!Array.isArray(a2474)) {
    return a2475.slice();
  }
  let a2477 = [];
  for (let a2499 of a2474) {
    let a2500 = +a2499;
    if (a2500 >= 1 && a2500 <= 65535 && a2477.indexOf(a2500) < 0) {
      a2477.push(a2500);
    }
  }
  if (a2477.length) {
    return a2477;
  } else {
    return a2475.slice();
  }
}
function se(a2504, a2505) {
  let a2507 = [];
  (Array.isArray(a2504) ? a2504 : []).forEach(function (a2518) {
    a2518 = Y(a2518);
    if (a2518 && a2507.indexOf(a2518) < 0 && a2507.length < (a2505 || 30)) {
      a2507.push(a2518);
    }
  });
  return a2507;
}
function bt(a2522, a2523, a2524) {
  return Object.assign({
    name: a2522,
    uuid: a2523 || crypto.randomUUID(),
    subToken: pt(10),
    quota: 0,
    expiry: 0,
    speed: 0,
    ports: [],
    operator: "",
    fp: "chrome",
    maxConn: 10,
    enabled: true,
    note: "",
    createdAt: Date.now()
  }, a2524 || {});
}
async function I(a2528, a2529) {
  let a2531 = Date.now();
  if (!a2529 && et && a2531 - Rt < an) {
    return et;
  }
  let a2532 = null;
  let a2533 = false;
  if (a2528.KV) {
    let a2588 = await st(a2528, kt, 2);
    if (a2588.ok) {
      a2532 = a2588.v;
    } else {
      a2533 = true;
    }
  }
  if (a2533 && et) {
    Rt = a2531;
    return et;
  }
  let a2534;
  if (a2532 && Array.isArray(a2532.users)) {
    a2534 = a2532;
  } else {
    let a2589 = (a2528.UUID || "").split(_k(133)).map(function (a2591) {
      return a2591.trim().toLowerCase();
    }).filter(ve);
    let a2590 = ["main", "user2", "user3", "user4", "user5"];
    a2534 = {
      users: a2589.slice(0, 5).map(function (a2592, a2593) {
        return bt(a2590[a2593] || "user" + (a2593 + 1), a2592);
      })
    };
    if (a2528.KV && !a2533 && a2534.users.length) {
      try {
        E(_k(68));
        await a2528.KV.put(kt, JSON.stringify(a2534));
      } catch (a2594) {
        R(a2594);
      }
    }
  }
  et = a2534;
  Rt = a2531;
  return a2534;
}
async function lt(a2611, a2612) {
  if (!a2611.KV) {
    throw new Error(_k(70));
  }
  await ie(a2611, kt, JSON.stringify({
    users: a2612.users,
    updatedAt: Date.now()
  }), 4);
  et = {
    users: a2612.users
  };
  Rt = Date.now();
}
async function ce(a2619, a2620) {
  let a2622 = Date.now();
  if (!a2620 && yt && a2622 - ge < ga) {
    return yt;
  }
  let a2623 = null;
  let a2624 = false;
  if (a2619.KV) {
    let a2699 = await st(a2619, mt, 2);
    if (a2699.ok) {
      a2623 = a2699.v;
    } else {
      a2624 = true;
    }
  }
  let a2625 = (a2619[_k(264)] || a2619.PROXY_IP || "").split(_k(133)).map(Y).filter(Boolean);
  if (a2623 && !a2623.v) {
    let a2706 = {
      v: 2,
      panelPass: a2623.panelPass || a2619.PANEL_PASS || "god",
      subToken: a2623.subToken || a2619.SUB_TOKEN || pt(12),
      [_k(39)]: Array.isArray(a2623[_k(39)]) && a2623[_k(39)].length ? a2623[_k(39)].map(Y).filter(Boolean) : a2625.length ? a2625.slice() : he.slice(),
      addresses: Array.isArray(a2623.addresses) ? a2623.addresses.map(Y).filter(Boolean) : [],
      tlsPorts: Ne.slice(),
      plainPorts: Oe.slice(),
      telegram: a2623.telegram || z,
      warpEnabled: !!a2623.warpEnabled,
      warpMode: a2623.warpMode === "manual" ? "manual" : "auto",
      warpEndpoint: a2623.warpEndpoint || "",
      warpPro: !!a2623.warpPro,
      warpEndpoints: Array.isArray(a2623.warpEndpoints) && a2623.warpEndpoints.length ? a2623.warpEndpoints.map(String).filter(Boolean) : (a2623.warpEndpoint ? [String(a2623.warpEndpoint)] : [WARP_EP_DEF]),
      warpManualConf: String(a2623.warpManualConf || ""),
      tgBot: "",
      tgBotSecret: "",
      tgBotHookToken: "",
      tgBotUser: null,
      tgBotUrl: "",
      tgBotAdmin: 0,
      updatedAt: Date.now()
    };
    let a2707 = await I(a2619);
    if (!a2707.users.length) {
      let a2708 = (Array.isArray(a2623.uuids) ? a2623.uuids : []).map(function (a2709) {
        return String(a2709).toLowerCase();
      }).filter(ve);
      if (!a2708.length) {
        a2708.push(crypto.randomUUID());
      }
      a2707.users = a2708.map(function (a2718, a2719) {
        return bt(a2719 === 0 ? "main" : "user" + (a2719 + 1), a2718);
      });
      if (a2619.KV) {
        try {
          E(_k(68));
          await a2619.KV.put(kt, JSON.stringify({
            users: a2707.users,
            updatedAt: Date.now()
          }));
        } catch (a2720) {
          R(a2720);
        }
      }
      et = a2707;
      Rt = Date.now();
    }
    if (a2619.KV) {
      try {
        E(_k(68));
        await a2619.KV.put(mt, JSON.stringify(a2706));
      } catch (a2721) {
        R(a2721);
      }
    }
    yt = a2706;
    ge = a2622;
    return a2706;
  }
  let a2626 = a2623 && a2623.v ? a2623 : {};
  let a2627 = {
    v: 2,
    panelPass: a2626.panelPass || a2619.PANEL_PASS || "god",
    subToken: a2626.subToken || a2619.SUB_TOKEN || pt(12),
    [_k(39)]: Array.isArray(a2626[_k(39)]) && a2626[_k(39)].length ? a2626[_k(39)].map(Y).filter(Boolean) : a2625.length ? a2625.slice() : he.slice(),
    addresses: Array.isArray(a2626.addresses) ? a2626.addresses.map(Y).filter(Boolean) : [],
    tlsPorts: Ht(a2626.tlsPorts, Ne),
    plainPorts: Ht(a2626.plainPorts, Oe),
    telegram: a2626.telegram || z,
    pxSeed2: a2626.pxSeed2 || 0,
    warpEnabled: !!a2626.warpEnabled,
    warpMode: a2626.warpMode === "manual" ? "manual" : "auto",
    warpEndpoint: String(a2626.warpEndpoint || ""),
    warpPro: !!a2626.warpPro,
    warpEndpoints: Array.isArray(a2626.warpEndpoints) && a2626.warpEndpoints.length ? a2626.warpEndpoints.map(String).filter(Boolean).slice(0, 10) : (a2626.warpEndpoint ? [String(a2626.warpEndpoint)] : [WARP_EP_DEF]),
    warpManualConf: String(a2626.warpManualConf || ""),
    tgBot: String(a2626.tgBot || ""),
    tgBotSecret: String(a2626.tgBotSecret || ""),
    tgBotHookToken: String(a2626.tgBotHookToken || ""),
    tgBotUser: a2626.tgBotUser || null,
    tgBotUrl: String(a2626.tgBotUrl || ""),
    tgBotAdmin: +a2626.tgBotAdmin || 0,
    updatedAt: a2626.updatedAt || Date.now()
  };
  if (a2619.KV && a2623 && a2623.v && !a2627.pxSeed2) {
    a2627.pxSeed2 = 1;
    let a2722 = a2627[_k(39)].length;
    a2627[_k(39)] = se(gr.concat(a2627[_k(39)]), 30);
    if (a2627[_k(39)].length !== a2722) {
      try {
        E(_k(68));
        await a2619.KV.put(mt, JSON.stringify(Object.assign({}, a2627, {
          updatedAt: Date.now()
        })));
      } catch (a2726) {
        R(a2726);
      }
    }
  }
  if (a2619.KV && !a2623 && !a2624) {
    let a2727 = await I(a2619);
    if (!a2727.users.length) {
      a2727.users = [bt("main")];
      try {
        E(_k(68));
        await a2619.KV.put(kt, JSON.stringify({
          users: a2727.users,
          updatedAt: Date.now()
        }));
      } catch (a2728) {
        R(a2728);
      }
      et = a2727;
      Rt = Date.now();
    }
    try {
      E(_k(68));
      await a2619.KV.put(mt, JSON.stringify(a2627));
    } catch (a2729) {
      R(a2729);
    }
  }
  a2627.setupMode = !a2627.panelPass;
  yt = a2627;
  ge = a2622;
  return a2627;
}
async function W(a2731, a2732) {
  if (!a2731.KV) {
    throw new Error(_k(70));
  }
  let a2734 = {
    v: 2,
    panelPass: a2732.panelPass,
    subToken: a2732.subToken,
    [_k(39)]: a2732[_k(39)],
    addresses: a2732.addresses,
    tlsPorts: a2732.tlsPorts,
    plainPorts: a2732.plainPorts,
    telegram: a2732.telegram,
    pxSeed2: 1,
    tgBot: a2732.tgBot || "",
    tgBotSecret: a2732.tgBotSecret || "",
    tgBotHookToken: a2732.tgBotHookToken || "",
    tgBotUser: a2732.tgBotUser || null,
    tgBotUrl: a2732.tgBotUrl || "",
    tgBotAdmin: +a2732.tgBotAdmin || 0,
    warpEnabled: !!a2732.warpEnabled,
    warpMode: a2732.warpMode === "manual" ? "manual" : "auto",
    warpEndpoint: a2732.warpEndpoint || "",
    warpPro: !!a2732.warpPro,
    warpEndpoints: Array.isArray(a2732.warpEndpoints) && a2732.warpEndpoints.length ? a2732.warpEndpoints : (a2732.warpEndpoint ? [a2732.warpEndpoint] : [WARP_EP_DEF]),
    warpManualConf: a2732.warpManualConf || "",
    updatedAt: Date.now()
  };
  await ie(a2731, mt, JSON.stringify(a2734), 4);
  a2734.setupMode = false;
  yt = a2734;
  ge = Date.now();
}
async function Ue(a2740, a2741) {
  let a2743 = await crypto.subtle.importKey(_k(228), ft.encode(String(a2740)), {
    name: "HMAC",
    hash: _k(232)
  }, false, ["sign"]);
  let a2744 = await crypto.subtle.sign("HMAC", a2743, ft.encode(String(a2741)));
  return _t(new Uint8Array(a2744)).slice(0, 32);
}
async function He(a2749) {
  let a2751 = Date.now() + 604800000;
  let a2752 = await Ue(a2749, a2751);
  return "pauth=" + a2751 + _k(17) + a2752 + "; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800";
}
async function Ge(a2762, a2763) {
  if (!a2763.panelPass) {
    return false;
  }
  let a2765 = xr(a2762.headers.get("cookie")).pauth;
  if (!a2765) {
    return false;
  }
  let a2766 = a2765.indexOf(_k(17));
  if (a2766 < 1) {
    return false;
  }
  let a2767 = +a2765.slice(0, a2766);
  if (!a2767 || a2767 < Date.now()) {
    return false;
  }
  let a2768 = await Ue(a2763.panelPass, a2767);
  let a2769 = a2765.slice(a2766 + 1);
  if (a2768.length !== a2769.length) {
    return false;
  }
  let a2770 = 0;
  for (let a2784 = 0; a2784 < a2768.length; a2784++) {
    a2770 |= a2768.charCodeAt(a2784) ^ a2769.charCodeAt(a2784);
  }
  return a2770 === 0;
}
var Gt = new Map();
function ha(a2785) {
  let a2787 = Gt.get(a2785);
  if (a2787) {
    if (Date.now() - a2787.t > 60000) {
      Gt.delete(a2785);
      return false;
    } else {
      return a2787.n >= 8;
    }
  } else {
    return false;
  }
}
function ba(a2794) {
  let a2795 = Gt.get(a2794) || {
    n: 0,
    t: Date.now()
  };
  a2795.n++;
  a2795.t = Date.now();
  Gt.set(a2794, a2795);
}
function Qt(a2796, a2797, a2798, a2799, a2800, a2801, a2802, a2803) {
  let a2805 = new URLSearchParams();
  a2805.set(_k(176), _k(177));
  a2805.set(_k(178), a2799 ? _k(179) : _k(177));
  if (a2799) {
    a2805.set(_k(180), a2800);
    a2805.set(_k(181), _k(182));
  }
  a2805.set(_k(183), dt(a2803));
  a2805.set(_k(184), _k(185));
  a2805.set(_k(186), a2800);
  a2805.set(_k(187), _k(188) + (a2802 ? _k(89) + a2802 : ""));
  let a2806 = a2801 || _k(189) + (a2799 ? _k(190) : _k(191)) + _k(48) + a2798 + (a2797 === a2800 ? "" : _k(48) + a2797.replace(new RegExp(_k(192), _k(47)), ""));
  return _k(193) + a2796 + _k(194) + a2797 + _k(19) + a2798 + _k(88) + a2805.toString() + _k(195) + encodeURIComponent(a2806);
}
var va = {
  [_k(1)]: "nl22",
  [_k(2)]: "nl73",
  [_k(3)]: "nl105",
  "147.45.117.151": "nl151",
  "147.90.11.46": "nl146",
  "66.151.33.31": "nl31",
  "77.238.228.195": "nl195"
};
function ma(a2825) {
  let a2827 = String(a2825 || "").toLowerCase();
  if (new RegExp(_k(196), "").test(a2827)) {
    return va[a2827] || _k(197) + a2827.split(_k(17)).slice(2).join(_k(48));
  }
  let a2828 = a2827.match(new RegExp(_k(198), ""));
  if (a2828) {
    return _k(199) + a2828[1];
  }
  let a2829 = a2827.replace(new RegExp(_k(200), _k(47)), "").split(_k(17));
  if (a2829.length > 2 && a2829[1].length <= 3) {
    return (a2829[0] + _k(48) + a2829[1]).slice(0, 14);
  } else {
    return (a2829[0] || _k(201)).slice(0, 12);
  }
}
var xa = {
  NL: "هلند",
  IR: "ایران",
  DE: "آلمان",
  FR: "فرانسه",
  GB: "بریتانیا",
  US: "آمریکا",
  CA: "کانادا",
  SG: "سنگاپور",
  JP: "ژاپن",
  HK: "هنگ‌کنگ",
  KR: "کره جنوبی",
  TW: "تایوان",
  TR: "ترکیه",
  AE: "امارات",
  RU: "روسیه",
  RO: "رومانی",
  SE: "سوئد",
  FI: "فنلاند",
  NO: "نروژ",
  DK: "دانمارک",
  AT: "اتریش",
  BE: "بلژیک",
  IT: "ایتالیا",
  ES: "اسپانیا",
  PT: "پرتغال",
  PL: "لهستان",
  CH: "سوئیس",
  CZ: "چک",
  UA: "اوکراین",
  IN: "هند",
  BR: "برزیل",
  AU: "استرالیا",
  BG: "بلغارستان",
  GR: "یونان",
  HU: "مجارستان",
  SA: "عربستان",
  QA: "قطر",
  MY: "مالزی",
  ID: "اندونزی",
  VN: "ویتنام",
  TH: "تایلند",
  KZ: "قزاقستان",
  AM: "ارمنستان",
  GE: "گرجستان",
  AZ: "آذربایجان",
  LT: "لیتوانی",
  LV: "لتونی",
  EE: "استونی",
  AL: "آلبانی",
  RS: "صربستان",
  CY: "قبرس",
  IE: "ایرلند",
  IS: "ایسلند",
  LU: "لوکزامبورگ",
  NZ: "نیوزیلند",
  MX: "مکزیک",
  AR: "آرژانتین",
  ZA: "آفریقای جنوبی",
  EG: "مصر"
};
function ya(a2844) {
  if (!a2844 || a2844.length !== 2 || !new RegExp(_k(202), "").test(a2844)) {
    return "";
  } else {
    return String.fromCodePoint(a2844.toUpperCase().charCodeAt(0) + 127397, a2844.toUpperCase().charCodeAt(1) + 127397);
  }
}
var Ve = new Map();
async function wa(a2850) {
  try {
    let _6h = ((await (await fetch(_k(25) + encodeURIComponent(a2850) + _k(203), {
      headers: {
        accept: _k(27)
      },
      signal: AbortSignal.timeout(4000)
    })).json()).Answer || []).filter(function (_6i) {
      return _6i.type === 1;
    }).map(function (_6j) {
      return _6j.data;
    });
    if (_6h.length) {
      return _6h[0];
    } else {
      return "";
    }
  } catch {
    return "";
  }
}
async function Ke(a2869) {
  let a2871 = await (await fetch(_k(204) + a2869 + _k(205), {
    signal: AbortSignal.timeout(6000)
  })).json();
  const a2872 = {
    cc: "",
    fa: ""
  };
  a2872.flag = "";
  a2872.ip = a2869;
  if (!a2871 || a2871.status !== _k(206)) {
    return a2872;
  }
  let a2873 = String(a2871.countryCode || "").toUpperCase();
  return {
    cc: a2873,
    fa: xa[a2873] || a2871.country || "",
    flag: ya(a2873),
    ip: a2869
  };
}
async function ka(a2883) {
  let a2885 = String(a2883 || "").toLowerCase().trim();
  if (!a2885) {
    return {
      cc: "",
      fa: "",
      flag: ""
    };
  }
  let a2886 = Ve.get(a2885);
  if (a2886 && Date.now() - a2886.t < 21600000) {
    return a2886.v;
  }
  let a2887;
  try {
    if (new RegExp(_k(196), "").test(a2885)) {
      a2887 = await Ke(a2885);
    } else {
      let _6k = await wa(a2885);
      a2887 = _6k ? await Ke(_6k) : {
        cc: "",
        fa: "",
        flag: ""
      };
    }
  } catch {
    a2887 = {
      cc: "",
      fa: "",
      flag: ""
    };
  }
  Ve.set(a2885, {
    t: Date.now(),
    v: a2887
  });
  return a2887;
}
async function _godGeo4(pset) {
  const m = {};
  try {
    const l4 = ((pset && pset[_k(39)]) || []).slice(0, 4);
    await Promise.all(l4.map(async function (p) {
      try {
        m[p] = await ka(p);
      } catch (e) {}
    }));
  } catch (e) {}
  return m;
}
function _a(a2907, a2908) {
  let a2910 = [];
  (a2908.tlsPorts || []).forEach(function (_6l) {
    const _6m = {
      port: _6l,
      tls: true
    };
    a2910.push(_6m);
  });
  (a2908.plainPorts || []).forEach(function (_6n) {
    const _6o = {
      port: _6n,
      tls: false
    };
    a2910.push(_6o);
  });
  if (Array.isArray(a2907.ports) && a2907.ports.length) {
    return a2910.filter(function (_6p) {
      return a2907.ports.indexOf(_6p.port) > -1;
    });
  } else {
    return a2910;
  }
}
function Fe(a2929, a2930, a2931, aGEO) {
  let a2933 = Jt(a2929.operator);
  let a2934 = ""; /* اسم کانفیگ‌های اصلی همیشه پیش‌فرض — تگ اپراتور فقط روی کانفیگ‌های اضافهٔ دسته */
  let a2935 = [a2931];
  for (let _6q of a2930.addresses) {
    if (_6q && a2935.indexOf(_6q) < 0) {
      a2935.push(_6q);
    }
  }
  let a2936 = _a(a2929, a2930);
  let a2937 = [];
  let a2938 = dt(a2929.fp);
  for (let _6r of a2935) {
    for (let _6s of a2936) {
      let _6t = _k(207) + a2934 + _k(48) + a2929.name + _k(48) + (_6s.tls ? _k(190) : _k(191)) + _k(48) + _6s.port + (_6r === a2931 ? "" : _k(48) + _6r.replace(new RegExp(_k(192), _k(47)), ""));
      a2937.push(Qt(a2929.uuid, _6r, _6s.port, _6s.tls, a2931, _6t, null, a2938));
    }
  }
  for (let _ipc of ipcLinks(a2929, a2931, a2936, a2934, a2938)) a2937.push(_ipc);
  let a2939 = (a2936.find(function (_6u) {
    return _6u.tls;
  }) || {}).port || 0;
  if (a2939) {
    for (let _6w of be) {
      let _6x = _k(207) + a2934 + _k(48) + a2929.name + _k(208) + _6w;
      a2937.push(Qt(a2929.uuid, _6w, a2939, true, a2931, _6x, null, a2938));
    }
    let _6v = (a2930[_k(39)] || []).slice(0, 4);
    let _6wcc = {};
    for (let _6y of _6v) {
      let _lbl = '';
      const _g = aGEO && aGEO[_6y];
      if (_g && _g.cc) {
        const _n = (_6wcc[_g.cc] || 0) + 1;
        _6wcc[_g.cc] = _n;
        _lbl = (_g.flag || '') + _g.cc + (_n > 1 ? '-' + _n : '');
      }
      if (!_lbl) _lbl = ma(_6y);
      let _6z = _k(207) + a2934 + _k(48) + a2929.name + _k(209) + _lbl;
      a2937.push(Qt(a2929.uuid, a2931, a2939, true, a2931, _6z, _k(210) + encodeURIComponent(_6y), a2938));
    }
  }
  return a2937;
}
function rn(a3003) {
  return String(a3003).replace(new RegExp(_k(89), _k(47)), _k(143)).replace(new RegExp(_k(144), _k(47)), _k(145)).replace(new RegExp(_k(146), _k(47)), _k(147)).replace(new RegExp(_k(211), _k(47)), _k(212));
}
function Ca(a3005) {
  let a3007 = JSON.stringify(a3005).replace(new RegExp(_k(144), _k(47)), _k(213)).replace(new RegExp(_k(214), _k(47)), _k(214)).replace(new RegExp(_k(215), _k(47)), _k(215));
  return fa.split(_k(216)).join(a3007);
}
async function $e(a3008, a3009, a3010, a3011, a3012) {
  let a3014 = a3009.searchParams.get(_k(217)) || a3009.searchParams.get(_k(218)) || a3009.searchParams.get(_k(219)) || "";
  if (!a3014 && a3009.pathname.indexOf(_k(220)) === 0) {
    a3014 = a3009.pathname.slice(5);
  }
  if (!a3014) {
    return new Response(_k(221), {
      status: 404
    });
  }
  let a3015 = false;
  let a3016 = null;
  if (a3014 === a3011.subToken) {
    a3015 = true;
  } else {
    a3016 = a3012.users.find(function (_70) {
      return _70.subToken === a3014;
    });
  }
  if (!a3015 && !a3016) {
    a3012 = await I(a3010, true);
    a3016 = a3012.users.find(function (_71) {
      return _71.subToken === a3014;
    });
  }
  if (!a3015 && !a3016) {
    return new Response(_k(221), {
      status: 404
    });
  }
  let a3017 = a3009.hostname;
  if (a3009.searchParams.get(_k(222)) === _k(223)) {
    let _72 = await Mt(a3010);
    let _73 = _72.c || {};
    let _74 = _72.p || {};
    let _75 = {};
    (a3015 ? a3012.users.filter(function (_76) {
      return _76.enabled !== false;
    }) : [a3016]).forEach(function (_77) {
      _75[_77.name] = {
        conns: _74[_77.uuid] || 0,
        tunnels: _73[_77.uuid] || 0,
        maxConn: _77.maxConn || 10
      };
    });
    return g({
      ok: true,
      live: _75,
      t: Date.now()
    });
  }
  let a3018 = a3015 ? a3012.users.filter(function (_7b) {
    return _7b.enabled !== false;
  }) : [a3016];
  if (!a3018.length) {
    return new Response(_k(226), {
      status: 404
    });
  }
  const _wdl = a3009.searchParams.get("warpdl");
  if (_wdl === "1" || _wdl === "2") {
    if (!a3011.warpEnabled) {
      return new Response("warp disabled", {
        status: 404
      });
    }
    const _wc9 = await wcGet(a3010);
    const _wcq = String(a3009.searchParams.get("wcat") || "").replace(/[^a-z0-9]/g, "").slice(0, 20);
    const _wfiles = [];
    for (const _wu9 of a3018) {
      const _ucats = wcUserCats(_wc9, _wu9.uuid);
      const _cid = _wcq ? (_ucats.indexOf(_wcq) >= 0 ? _wcq : null) : _ucats[0];
      if (!_cid) continue;
      const _weps = wcEps(_wc9, _cid, a3011);
      if (!_weps) continue;
      const _wa9 = await warpAccountFor(a3010, _wu9, a3011);
      if (!_wa9) continue;
      warpBuildFiles(_wa9, _wu9.name, _weps, _wdl === "2").forEach(function (_wf9) {
        _wfiles.push(_wf9);
      });
    }
    if (!_wfiles.length) {
      return new Response("warp unavailable", {
        status: 404
      });
    }
    return new Response(warpZipBytes(_wfiles), {
      headers: {
        "content-type": "application/zip",
        "content-disposition": "attachment; filename=\"" + (_wdl === "2" ? "warp-pro" : "warp") + (_wcq && _wcq !== WC_GEN ? "-" + _wcq : "") + ".zip" + "\"",
        "cache-control": "no-store"
      }
    });
  }
  let a3019 = [];
  let a3020 = await Mt(a3010);
  const _geo4 = await _godGeo4(a3011);
  for (let _7c of a3018) {
    let _7d = await nt(a3010, _7c.uuid);
    a3019.push({
      name: _7c.name,
      quota: _7c.quota || 0,
      expiry: _7c.expiry || 0,
      holdMs: _7c.holdMs || 0,
      speed: _7c.speed || 0,
      operator: _7c.operator || "",
      fp: dt(_7c.fp),
      maxConn: _7c.maxConn || 10,
      conns: a3020.p && a3020.p[_7c.uuid] || 0,
      tunnels: a3020.c && a3020.c[_7c.uuid] || 0,
      up: _7d.up,
      down: _7d.down,
      links: Fe(_7c, a3011, a3017, _geo4).map(function (_7e) {
        let _7f = _7e.indexOf(_k(195));
        return {
          tag: _7f > 0 ? decodeURIComponent(_7e.slice(_7f + 1)) : _k(227),
          uri: _7e
        };
      })
    });
  }
  const _wcats = [];
  if (a3011.warpEnabled) {
    const _wcd = await wcGet(a3010);
    const _wseen = {};
    a3018.forEach(function (_wu) {
      wcUserCats(_wcd, _wu.uuid).forEach(function (_wid) {
        if (!_wseen[_wid] && wcEps(_wcd, _wid, a3011)) {
          _wseen[_wid] = 1;
          _wcats.push({ id: _wid, name: wcName(_wcd, _wid) });
        }
      });
    });
  }
  let a3021 = {
    app: It,
    version: N,
    telegram: a3011.telegram || z,
    host: a3017,
    generatedAt: Math.floor(Date.now() / 30000) * 30000,
    operators: ipcOps(),
    fingerprints: te,
    users: a3019,
    tlsCount: (a3011.tlsPorts || []).length,
    plainCount: (a3011.plainPorts || []).length,
    updatedAt: a3011.updatedAt || 0,
    warp: {
      on: !!a3011.warpEnabled && a3018.length > 0,
      pro: !!a3011.warpPro,
      zip: "/sub?token=" + encodeURIComponent(a3014) + "&warpdl=1",
      zipPro: "/sub?token=" + encodeURIComponent(a3014) + "&warpdl=2",
      cats: _wcats.map(function (_wc) {
        return { name: _wc.name, zip: "/sub?token=" + encodeURIComponent(a3014) + "&warpdl=1&wcat=" + _wc.id, zipPro: "/sub?token=" + encodeURIComponent(a3014) + "&warpdl=2&wcat=" + _wc.id };
      })
    }
  };
  let a3022 = a3009.searchParams.get(_k(228)) === _k(223);
  let a3023 = (a3008.headers.get(_k(229)) || "").toLowerCase();
  if (a3009.searchParams.get(_k(230)) === _k(223) || !a3022 && a3023.slice(0, 9) === _k(231)) {
    let _7g = Ca(a3021);
    let _7h = await crypto.subtle.digest(_k(232), ft.encode(_7g));
    let _7i = _k(211) + _t(new Uint8Array(_7h)).slice(0, 32) + _k(211);
    let _7j = _k(233);
    let _7k = a3008.headers.get(_k(234));
    if (_7k && _7k === _7i) {
      return new Response(null, {
        status: 304,
        headers: {
          etag: _7i,
          [_k(235)]: _7j
        }
      });
    } else {
      return new Response(_7g, {
        headers: {
          [_k(54)]: _k(236),
          [_k(235)]: _7j,
          etag: _7i
        }
      });
    }
  }
  /* هدرهای استاندارد اشتراک برای کلاینت‌های حرفه‌ای (Subscription-Userinfo و …) */
  let a3030 = 0;
  let a3031 = 0;
  let a3032 = 0;
  let a3033 = 0;
  a3019.forEach(function (_7n) {
    a3030 += _7n.up || 0;
    a3031 += _7n.down || 0;
    if (_7n.quota > 0) a3032 += _7n.quota;
    if (_7n.expiry > 0 && !(_7n.holdMs > 0) && (!a3033 || _7n.expiry < a3033)) a3033 = _7n.expiry;
  });
  const a3035 = { [_k(54)]: _k(237) };
  a3035["subscription-userinfo"] = "upload=" + a3030 + "; download=" + a3031 + (a3032 > 0 ? "; total=" + a3032 : "") + (a3033 > 0 ? "; expire=" + Math.floor(a3033 / 1000) : "");
  const a3036 = It + (a3016 && a3016.name ? " - " + a3016.name : "");
  a3035["profile-title"] = "base64:" + guB64(a3036);
  a3035["profile-update-interval"] = "6";
  a3035["support-url"] = a3011.telegram || z;
  a3035["profile-web-page-url"] = "https://" + a3017 + "/sub?token=" + encodeURIComponent(a3014) + "&web=1";
  const a3037 = _k(207) + (a3016 && a3016.name ? _k(48) + String(a3016.name).replace(/[^A-Za-z0-9_-]/g, "") : "");
  a3035["content-disposition"] = "attachment; filename=\"" + a3037 + "\"; filename*=UTF-8''" + encodeURIComponent(a3036);
  let a3024 = [];
  for (let _7l of a3019) {
    for (let _7m of _7l.links) {
      a3024.push(_7m.uri);
    }
  }
  if (a3022) {
    return new Response(a3024.join(_k(122)), { headers: a3035 });
  } else {
    return new Response(btoa(a3024.join(_k(122))), { headers: a3035 });
  }
}
var _d1mirrorAt = 0;
async function Qe(a3168, a3169, a3170, a3171, a3172, a3173) {
  let a3175 = a3168.headers.get(_k(166)) || _k(21);
  let a3176 = a3169.pathname;
  if (a3176 === "/api/session" && a3168.method === "GET") {
    let a3557 = a3168.cf && a3168.cf.colo || "";
    if (await Ge(a3168, a3171)) {
      return g({
        authed: true,
        host: a3169.origin,
        kvBound: !!a3170.KV,
        version: N,
        app: It,
        colo: a3557,
        entryIps: be.length,
        settings: {
          [_k(39)]: a3171[_k(39)],
          addresses: a3171.addresses,
          tlsPorts: a3171.tlsPorts,
          plainPorts: a3171.plainPorts,
          subToken: a3171.subToken,
          telegram: a3171.telegram
        }
      });
    } else {
      return g({
        authed: false,
        setup: !!a3171.setupMode,
        kvBound: !!a3170.KV,
        version: N,
        app: It,
        telegram: a3171.telegram || z,
        colo: a3557
      });
    }
  }
  if (a3176 === "/api/login" && a3168.method === _k(53)) {
    if (ha(a3175)) {
      return g({
        error: "تلاش زیاد — یک دقیقه صبر کنید"
      }, 429);
    }
    if (!a3171.panelPass) {
      return g({
        error: "پنل هنوز راه‌اندازی نشده است"
      }, 400);
    }
    let a3558 = await F(a3168);
    const a3559 = {
      ok: true
    };
    if (a3558 && a3558.pass === a3171.panelPass) {
      return g(a3559, 200, {
        "set-cookie": await He(a3171.panelPass)
      });
    } else {
      ba(a3175);
      return g({
        error: "رمز عبور اشتباه است"
      }, 401);
    }
  }
  const a3177 = {
    ok: true
  };
  if (a3176 === "/api/logout" && a3168.method === _k(53)) {
    return g(a3177, 200, {
      "set-cookie": "pauth=; Path=/; Max-Age=0"
    });
  }
  if (!(await Ge(a3168, a3171))) {
    return g({
      error: "unauthorized"
    }, 401);
  }
  if (a3176 === "/api/stats" && a3168.method === "GET") {
    let a3563 = await $r(a3170);
    Be(a3170, a3173, 480000);
    try {
      a3563.nodes = await kvGet(a3170, 'god_node_stats', {});
      const gnq = await kvGet(a3170, 'god_nodes', { nodes: [] });
      ((gnq && gnq.nodes) || []).forEach(function (nq) {
        if (a3563.nodes[nq.id]) a3563.nodes[nq.id].name = nq.name;
      });
    } catch (e) {}
    try {
      if (a3170.D1) {
        /* fix-13i: خطای گذرای D1 (بوت isolate سرد) → تا ۳ تلاش با فاصله، جلوی «D1 قطع» نمایشی */
        let r1 = null;
        for (let t13 = 0; t13 < 3 && !r1; t13++) {
          try {
            r1 = await a3170.D1.prepare('SELECT COUNT(*) AS n, COALESCE(SUM(up),0) AS tu, COALESCE(SUM(down),0) AS td FROM usage').first();
          } catch (e13) {
            if (t13 < 2) await new Promise(function (r13) { setTimeout(r13, 300 * (t13 + 1)); });
            else throw e13;
          }
        }
        await _godD1Boot();
        /* fix-13b: عدد امروز از state انباشته‌شده (حقیقت بین-آیزولیتی) */
        let _qs = null;
        try {
          const _qr = await a3170.D1.prepare('SELECT v FROM state WHERE k = ?1').bind('panel_d1stats').first();
          _qs = _qr ? JSON.parse(_qr.v) : null;
        } catch (e) {}
        if (!_qs) { try { _godD1QTick(); _qs = { rowsRead: _godD1q.rowsRead, rowsWritten: _godD1q.rowsWritten, hist: _godD1q.hist }; } catch (e) { _qs = null; } }
        a3563.d1 = { ok: true, usageRows: (r1 && r1.n) || 0, totalUp: (r1 && r1.tu) || 0, totalDown: (r1 && r1.td) || 0, today: { rowsRead: (_qs && _qs.rowsRead) || 0, rowsWritten: (_qs && _qs.rowsWritten) || 0 }, readLimit: 5000000, writeLimit: 100000, resetInMs: _godD1QReset(), hist: (_qs && Array.isArray(_qs.hist) ? _qs.hist.slice(-7) : []) };
        /* fix-13l: آینهٔ KV — isolate خراب هم d1 سالم برگرداند */
        try {
          if (Date.now() - _d1mirrorAt > 300000) {
            _d1mirrorAt = Date.now();
            const _raw13 = a3170.KV.__godKvRaw || a3170.KV;
            await _raw13.put('panel_d1mirror', JSON.stringify({ at: Date.now(), d: a3563.d1 })).catch(function () {});
          }
        } catch (e14a) {}
      }
    } catch (e13l) {
      /* fix-13l: D1 از این isolate در دسترس نیست → خواندن از آینهٔ KV */
      try {
        const _raw13b = a3170.KV.__godKvRaw || a3170.KV;
        const mv = await _raw13b.get('panel_d1mirror');
        const m = mv ? JSON.parse(mv) : null;
        if (m && m.d && m.d.ok && Date.now() - m.at < 86400000) a3563.d1 = Object.assign({}, m.d, { cached: true, cacheAt: m.at });
      } catch (e13m) {}
    }
    return g(a3563);
  }
  if (a3176 === "/api/users" && a3168.method === "GET") {
    let a3564 = [];
    let a3565 = await Mt(a3170);
    let a3564g = null;
    let a3564n = { assign: {} };
    try { a3564g = await godProfile(a3170); } catch (a3564e) {}
    try { a3564n = await godNodes(a3170); } catch (a3564f) {}
    let a3566 = 0;
    let a3567 = 0;
    let a3568 = 0;
    let a3569 = 0;
    let a3570 = 0;
    let a3571 = 0;
    let a3572 = Date.now();
    for (let a3574 of a3172.users) {
      let a3575 = await nt(a3170, a3574.uuid);
      let a3576 = a3575.up + a3575.down;
      a3566 += a3575.up;
      a3567 += a3575.down;
      if (a3574.quota > 0) {
        a3571 += a3574.quota;
      }
      if (a3574.enabled === false) {
        a3570++;
      } else if (a3574.expiry && a3572 >= a3574.expiry) {
        a3569++;
      }
      let a3577 = a3574.enabled !== false && (!a3574.expiry || !(a3572 >= a3574.expiry)) && (!(a3574.quota > 0) || !(a3576 >= a3574.quota));
      if (a3577) {
        a3568++;
      }
      a3564.push({
        name: a3574.name,
        uuid: a3574.uuid,
        subToken: a3574.subToken,
        quota: a3574.quota || 0,
        expiry: a3574.expiry || 0,
        speed: a3574.speed || 0,
        ports: a3574.ports || [],
        operator: a3574.operator || "",
        ipn: a3574.ipn || 0,
        fp: dt(a3574.fp),
        enabled: a3574.enabled !== false,
        note: a3574.note || "",
        createdAt: a3574.createdAt || 0,
        up: a3575.up,
        down: a3575.down,
        total: a3576,
        pct: a3574.quota > 0 ? Math.min(100, Math.round(a3576 * 100 / a3574.quota)) : 0,
        live: a3577,
        conns: a3565.p && a3565.p[a3574.uuid] || 0,
        tunnels: a3565.c && a3565.c[a3574.uuid] || 0,
        maxConn: a3574.maxConn || 10,
        frag: !!(a3564g && a3564g.users[String(a3574.uuid).toLowerCase()]),
        node: (a3564n.assign && a3564n.assign[a3574.uuid]) || "",
        holdMs: a3574.holdMs || 0,
        holdBase: a3574.holdBase || 0
      });
    }
    const a3573 = {
      users: a3564,
      totals: {},
      serverTime: a3572,
      tlsPorts: a3171.tlsPorts,
      plainPorts: a3171.plainPorts,
      operators: ipcOps(),
      fingerprints: te,
      host: a3169.hostname
    };
    a3573.totals.count = a3564.length;
    a3573.totals.active = a3568;
    a3573.totals.expired = a3569;
    a3573.totals.disabled = a3570;
    a3573.totals.quotaSum = a3571;
    a3573.totals.up = a3566;
    a3573.totals.down = a3567;
    return g(a3573);
  }
  if (a3176 === "/api/users" && a3168.method === _k(53)) {
    if (!a3170.KV) {
      return g({
        error: "این عملیات نیازمند اتصال KV است"
      }, 400);
    }
    a3172 = await I(a3170, true);
    let a3578 = await F(a3168);
    let a3579 = String(a3578 && a3578.name || "").trim();
    if (!/^[a-zA-Z0-9_-]{2,24}$/.test(a3579)) {
      return g({
        error: "نام کاربری: ۲ تا ۲۴ کاراکتر لاتین/عدد/خط تیره"
      }, 400);
    }
    if (a3172.users.some(function (a3590) {
      return a3590.name === a3579;
    })) {
      return g({
        error: "این نام قبلاً ثبت شده است"
      }, 400);
    }
    if (a3172.users.length >= 200) {
      return g({
        error: "حداکثر ۲۰۰ کاربر"
      }, 400);
    }
    let a3580 = Math.max(0, Math.min(1000000000000000, +a3578.quota || 0));
    let a3581 = Math.max(0, Math.min(4102444800000, +a3578.expiry || 0));
    let a3582 = Math.max(0, Math.min(10000, +a3578.speed || 0));
    let a3583 = Math.max(1, Math.min(50, Math.round(+a3578.maxConn || 10)));
    let a3584 = Ht(a3578.ports, []);
    let a3585 = String(a3578.note || "").slice(0, 200);
    let a3586 = Jt(a3578.operator);
    let a3587 = dt(a3578.fp);
    let a3588 = bt(a3579, null, {
      quota: a3580,
      expiry: a3581,
      speed: a3582,
      maxConn: a3583,
      ports: a3584,
      note: a3585,
      operator: a3586,
      fp: a3587
    });
    if (ipcN(a3578.ipn)) a3588.ipn = ipcN(a3578.ipn);
    let a3588h = Math.max(0, Math.min(3660 * 86400000, Math.round(+a3578.hold || 0)));
    if (a3588h > 0) {
      a3588.holdMs = a3588h;
      a3588.holdBase = 0;
    }
    a3172.users.push(a3588);
    try {
      await lt(a3170, a3172);
    } catch (a3591) {
      a3172.users.pop();
      return g({
        error: J(a3591)
      }, 500);
    }
    const a3589 = {
      ok: true,
      user: a3588
    };
    return g(a3589);
  }
  let a3178 = a3176.match(/^\/api\/users\/([a-zA-Z0-9_-]{2,24})$/);
  if (a3178) {
    let a3593 = a3178[1];
    a3172 = await I(a3170, true);
    let a3594 = a3172.users.findIndex(function (a3596) {
      return a3596.name === a3593;
    });
    if (a3594 < 0) {
      return g({
        error: "کاربر پیدا نشد"
      }, 404);
    }
    let a3595 = a3172.users[a3594];
    if (a3168.method === _k(79)) {
      if (!a3170.KV) {
        return g({
          error: "این عملیات نیازمند اتصال KV است"
        }, 400);
      }
      let a3597 = await F(a3168);
      let a3598 = Object.assign({}, a3595);
      if ("quota" in a3597) {
        a3595.quota = Math.max(0, Math.min(1000000000000000, +a3597.quota || 0));
      }
      if ("expiry" in a3597) {
        a3595.expiry = Math.max(0, Math.min(4102444800000, +a3597.expiry || 0));
      }
      if ("speed" in a3597) {
        a3595.speed = Math.max(0, Math.min(10000, +a3597.speed || 0));
      }
      if ("maxConn" in a3597) {
        a3595.maxConn = Math.max(1, Math.min(50, Math.round(+a3597.maxConn || 10)));
      }
      if ("ports" in a3597) {
        a3595.ports = Ht(a3597.ports, []);
      }
      if ("note" in a3597) {
        a3595.note = String(a3597.note || "").slice(0, 200);
      }
      if ("operator" in a3597) {
        a3595.operator = Jt(a3597.operator);
      }
      if ("ipn" in a3597) {
        if (ipcN(a3597.ipn)) a3595.ipn = ipcN(a3597.ipn);
        else delete a3595.ipn;
      }
      if (_k(183) in a3597) {
        a3595.fp = dt(a3597.fp);
      }
      if ("enabled" in a3597) {
        a3595.enabled = !!a3597.enabled;
      }
      if ("hold" in a3597) {
        const hv = Math.max(0, Math.min(3660 * 86400000, Math.round(+a3597.hold || 0)));
        if (hv > 0) {
          if (a3595.holdMs !== hv) {
            a3595.holdMs = hv;
            a3595.holdBase = 0;
            try {
              const hb = await nt(a3170, a3595.uuid);
              a3595.holdBase = hb.up + hb.down;
            } catch (a3597e) {}
          }
        } else {
          a3595.holdMs = 0;
          a3595.holdBase = 0;
        }
      }
      if ("node" in a3597) {
        try {
          const gn = await godNodes(a3170);
          const nv = String(a3597.node || "");
          if (nv && gn.nodes.some(function (n3) { return n3.id === nv; })) {
            gn.assign[a3595.uuid] = nv;
          } else {
            delete gn.assign[a3595.uuid];
          }
          await kvSet(a3170, "god_nodes", gn);
          try { await nodesPush(a3170); } catch (a3597f) {}
        } catch (a3597e) {}
      }
      if ("frag" in a3597) {
        try {
          const gf = await godProfile(a3170);
          const fid = String(a3595.uuid).toLowerCase();
          if (a3597.frag) gf.users[fid] = true;
          else delete gf.users[fid];
          await kvSet(a3170, _k(239), { cfg: gf.cfg, users: gf.users });
        } catch (a3597g) {}
      }
      try {
        await lt(a3170, a3172);
      } catch (a3601) {
        a3172.users[a3594] = a3598;
        return g({
          error: J(a3601)
        }, 500);
      }
      const a3599 = {
        ok: true,
        user: a3595
      };
      return g(a3599);
    }
    if (a3168.method === _k(82)) {
      if (!a3170.KV) {
        return g({
          error: "این عملیات نیازمند اتصال KV است"
        }, 400);
      }
      a3172.users.splice(a3594, 1);
      try {
        await lt(a3170, a3172);
      } catch (a3604) {
        return g({
          error: J(a3604)
        }, 500);
      }
      try {
        if (a3170.KV) {
          E("d");
          await a3170.KV.delete(Ut(a3595.uuid));
        }
      } catch (a3605) {
        R(a3605);
      }
      Ce(a3595.uuid);
      return g({
        ok: true
      });
    }
    if (a3168.method === _k(53)) {
      if (!a3170.KV) {
        return g({
          error: "این عملیات نیازمند اتصال KV است"
        }, 400);
      }
      let a3606 = await F(a3168);
      let a3607 = a3606 && a3606.action || "";
      if (a3607 === "toggle") {
        a3595.enabled = a3595.enabled === false;
      } else if (a3607 === "reset") {
        Ce(a3595.uuid);
        try {
          E(_k(68));
          await a3170.KV.put(Ut(a3595.uuid), JSON.stringify({
            up: 0,
            down: 0
          }));
        } catch (a3609) {
          R(a3609);
        }
      } else if (a3607 === "regen-uuid") {
        a3595.uuid = crypto.randomUUID();
      } else if (a3607 === "regen-sub") {
        a3595.subToken = pt(10);
      } else {
        return g({
          error: "عملیات نامشخص"
        }, 400);
      }
      try {
        await lt(a3170, a3172);
      } catch (a3610) {
        return g({
          error: J(a3610)
        }, 500);
      }
      const a3608 = {
        ok: true,
        user: a3595
      };
      return g(a3608);
    }
  }
  if (a3176 === "/api/userlinks" && a3168.method === "GET") {
    let a3617 = a3169.searchParams.get("name") || "";
    let a3618 = a3172.users.find(function (a3620) {
      return a3620.name === a3617;
    });
    if (!a3618) {
      a3172 = await I(a3170, true);
      a3618 = a3172.users.find(function (a3622) {
        return a3622.name === a3617;
      });
    }
    if (!a3618) {
      return g({
        error: "کاربر پیدا نشد"
      }, 404);
    }
    const _geo4u = await _godGeo4(a3171);
    let a3619 = Fe(a3618, a3171, a3169.hostname, _geo4u).map(function (a3632) {
      let a3634 = a3632.indexOf(_k(195));
      return {
        name: a3634 > 0 ? decodeURIComponent(a3632.slice(a3634 + 1)) : _k(227),
        uri: a3632
      };
    });
    return g({
      name: a3618.name,
      uuid: a3618.uuid,
      links: a3619,
      subUrl: a3169.origin + "/sub?token=" + a3618.subToken,
      webUrl: a3169.origin + "/sub?token=" + a3618.subToken + "&web=1",
      botUrl: a3171 && a3171.tgBotUser ? "https://t.me/" + (a3171.tgBotUser.username || a3171.tgBotUser) + "?start=" + a3618.subToken : ""
    });
  }
  if (a3176 === "/api/settings" && a3168.method === _k(53)) {
    let a3636 = (await F(a3168)) || {};
    if (["tlsPorts", "plainPorts", "telegram", "subToken"].some(function (a3637) {
      return a3637 in a3636;
    })) {
      return g({
        error: _k(265)
      }, 403);
    }
    if ("pass" in a3636) {
      if (!a3170.KV) {
        return g({
          error: "تغییر رمز نیازمند اتصال KV است"
        }, 400);
      }
      let a3638 = String(a3636.pass || "").trim();
      if (a3638.length < 5 || a3638.length > 64) {
        return g({
          error: "رمز باید ۵ تا ۶۴ کاراکتر باشد"
        }, 400);
      }
      try {
        const a3640 = {
          panelPass: a3638
        };
        await W(a3170, Object.assign({}, a3171, a3640));
      } catch (a3641) {
        return g({
          error: J(a3641)
        }, 500);
      }
      const a3639 = {
        ok: true
      };
      return g(a3639);
    }
    if (Array.isArray(a3636[_k(39)]) || Array.isArray(a3636.addresses)) {
      if (!a3170.KV) {
        return g({
          error: "این عملیات نیازمند اتصال KV است"
        }, 400);
      }
      let a3644 = Object.assign({}, a3171);
      let a9664 = false;
      if (Array.isArray(a3636[_k(39)])) {
        a3644[_k(39)] = se(a3636[_k(39)], 30);
        a9664 = true;
      }
      if (Array.isArray(a3636.addresses)) {
        a3644.addresses = se(a3636.addresses, 30);
      }
      try {
        await W(a3170, a3644);
      } catch (a3648) {
        return g({
          error: J(a3648)
        }, 500);
      }
      if (a9664) {
        try {
          await nodesPush(a3170, a3644);
        } catch (a9665) {}
      }
      const a3645 = {
        ok: true,
        [_k(39)]: a3644[_k(39)],
        addresses: a3644.addresses
      };
      return g(a3645);
    }
    return g({
      error: "درخواست نامعتبر است"
    }, 400);
  }
  if (a3176 === "/api/warp" && a3168.method === "GET") {
    let aW1 = await warpAll(a3170);
    let aW2 = [];
    (a3172.users || []).forEach(function (_wu) {
      const wa = aW1[_wu.uuid];
      aW2.push({
        uuid: _wu.uuid,
        name: _wu.name,
        has: !!wa,
        deviceId: wa && wa.deviceId || "",
        endpoint: wa && wa.endpoint || "",
        manual: !!(wa && wa.manual),
        created: wa && wa.created || 0
      });
    });
    const aW3 = {
      ok: true,
      warpEnabled: !!a3171.warpEnabled,
      warpMode: a3171.warpMode || "auto",
      warpEndpoint: a3171.warpEndpoint || "",
      warpPro: !!a3171.warpPro,
      warpEndpoints: a3171.warpEndpoints && a3171.warpEndpoints.length ? a3171.warpEndpoints : [a3171.warpEndpoint || WARP_EP_DEF],
      hasManual: !!(a3171.warpManualConf || ""),
      accounts: aW2
    };
    return g(aW3);
  }
  if (a3176 === "/api/warp" && a3168.method === _k(53)) {
    if (!a3170.KV) {
      return g({
        error: "این عملیات نیازمند اتصال KV است"
      }, 400);
    }
    let aW4 = (await F(a3168)) || {};
    if (aW4.action === "save-settings") {
      const aW5 = {
        warpEnabled: !!aW4.warpEnabled,
        warpMode: aW4.warpMode === "manual" ? "manual" : "auto",
        warpEndpoint: String(aW4.warpEndpoint || "").trim(),
        warpPro: !!aW4.warpPro,
        warpEndpoints: se(Array.isArray(aW4.warpEndpoints) ? aW4.warpEndpoints.map(String) : [], 10).filter(function (_wp) { return /^[^\s:\/]+:\d{2,5}$|^\[?[0-9a-fA-F:.]+\]?:\d{2,5}$/.test(_wp); })
      };
      if (typeof aW4.warpManualConf === "string" && aW4.warpManualConf.trim()) {
        if (!warpParseManual(aW4.warpManualConf)) {
          return g({
            error: "کلید دستی معتبر نیست — PrivateKey داخل متن پیدا نشد؛ محتوای کامل wg.conf را بچسبانید"
          }, 400);
        }
        aW5.warpManualConf = aW4.warpManualConf.trim();
      }
      try {
        await W(a3170, Object.assign({}, a3171, aW5));
      } catch (aW6) {
        return g({
          error: J(aW6)
        }, 500);
      }
      const aW7 = {
        ok: true,
        msg: "تنظیمات وارپ ذخیره شد"
      };
      return g(aW7);
    }
    if (aW4.action === "build") {
      const aWp0 = String(aW4.user || "");
      const aWp1 = (a3172.users || []).find(function (_wp2) {
        return _wp2.uuid === aWp0 || _wp2.name === aWp0;
      });
      if (!aWp1) {
        return g({
          error: "کاربر پیدا نشد"
        }, 404);
      }
      let aWp2 = null;
      if (a3171.warpMode !== "manual" && a3170.KV) {
        const aWp3 = await warpAll(a3170);
        aWp2 = aWp3[aWp1.uuid];
        if (!aWp2 && a3171.warpMode === "auto") {
          try {
            aWp2 = await warpRegister();
            aWp3[aWp1.uuid] = aWp2;
            await warpPut(a3170, aWp3);
          } catch (aWp4) {
            aWp2 = null;
          }
        }
      }
      if (!aWp2 && a3171.warpManualConf) {
        try {
          aWp2 = warpParseManual(a3171.warpManualConf);
        } catch (aWp5) {}
      }
      if (!aWp2) {
        return g({
          error: "برای این کاربر اکانت وارپی نیست و کلید دستی هم ذخیره نشده — اول اکانت بسازید یا کلید دستی ذخیره کنید"
        }, 400);
      }
      const aWp6 = !!aW4.pro;
      let aWp7 = Array.isArray(aW4.endpoints) && aW4.endpoints.length ? se(aW4.endpoints.map(String), 10) : (a3171.warpEndpoints && a3171.warpEndpoints.length ? a3171.warpEndpoints : [WARP_EP_DEF]);
      aWp7 = aWp7.filter(function (_wp3) {
        return String(_wp3).trim();
      }).slice(0, 10);
      if (!aWp7.length) {
        aWp7 = [WARP_EP_DEF];
      }
      const aWp8 = warpBuildFiles(aWp2, aWp1.name, aWp7, aWp6);
      const aWp9 = aWp7.map(function (_wp4, i2) {
        const aWq1 = String(aWp1.name || "user").replace(/[^A-Za-z0-9_-]/g, "") + "-" + (aWp6 ? "WP" : "WARP") + (i2 + 1);
        return {
          remark: aWq1,
          endpoint: _wp4,
          uri: warpLink(aWp2, aWq1, _wp4, aWp6)
        };
      });
      const aWq2 = {
        ok: true,
        pro: aWp6,
        userName: aWp1.name,
        endpoints: aWp7,
        links: aWp9,
        files: aWp8.map(function (_wp5) {
          return _wp5.name;
        }),
        zip: warpZip(aWp8)
      };
      return g(aWq2);
    }
    if (aW4.action === "new-account") {
      const aW8 = String(aW4.user || "");
      const aW9 = (a3172.users || []).find(function (_wu2) {
        return _wu2.uuid === aW8 || _wu2.name === aW8;
      });
      if (!aW9) {
        return g({
          error: "کاربر پیدا نشد"
        }, 404);
      }
      let aWa;
      try {
        aWa = await warpRegister();
      } catch (aWb) {
        return g({
          error: "ثبت اکانت وارپ ناموفق بود: " + J(aWb)
        }, 502);
      }
      const aWc = await warpAll(a3170);
      aWc[aW9.uuid] = aWa;
      await warpPut(a3170, aWc);
      const aWd = {
        ok: true,
        userName: aW9.name,
        deviceId: aWa.deviceId,
        v4: aWa.v4,
        msg: "اکانت وارپ برای «" + aW9.name + "» ساخته شد"
      };
      return g(aWd);
    }
    if (aW4.action === "revoke") {
      const aWe2 = String(aW4.user || "");
      const aWf2 = await warpAll(a3170);
      const aWg2 = aWf2[aWe2];
      if (!aWg2) {
        return g({
          error: "برای این کاربر اکانت وارپی ثبت نشده"
        }, 404);
      }
      let aWh2 = false;
      try {
        aWh2 = await warpRevoke(aWg2.token, aWg2.deviceId);
      } catch (aWi2) {}
      delete aWf2[aWe2];
      await warpPut(a3170, aWf2);
      const aWj2 = {
        ok: true,
        revoked: aWh2,
        msg: aWh2 ? "اکانت واقعاً در کلادفلر ابطال شد و رکورد حذف شد" : "رکورد از ساب حذف شد؛ ابطال سمت کلادفلر ناموفق بود — کلید را از کلاینت‌های کاربر هم پاک کنید"
      };
      return g(aWj2);
    }
    if (aW4.action === "test") {
      const aWk2 = Date.now();
      let aWl2;
      try {
        aWl2 = await warpRegister();
      } catch (aWm2) {
        return g({
          error: "API وارپ پاسخ نداد: " + J(aWm2)
        }, 502);
      }
      try {
        await warpRevoke(aWl2.token, aWl2.deviceId);
      } catch (aWn2) {}
      const aWo2 = {
        ok: true,
        ms: Date.now() - aWk2,
        deviceId: aWl2.deviceId,
        v4: aWl2.v4,
        msg: "API وارپ سالم است — ثبت و ابطال آزمایشی انجام شد"
      };
      return g(aWo2);
    }
    return g({
      error: "درخواست نامعتبر است"
    }, 400);
  }
  if (a3176 === "/api/proxytest" && a3168.method === _k(53)) {
    let a9660 = (await F(a3168)) || {};
    let a9661 = Array.isArray(a9660.addresses) && a9660.addresses.length ? se(a9660.addresses, 30) : se((a3171 && a3171[_k(39)]) || [], 30);
    const a9662 = {};
    await Promise.all(a9661.map(async function (a9663) {
      a9662[a9663] = await proxyProbe(a9663);
    }));
    return g({
      ok: true,
      results: a9662
    });
  }
  if (a3176 === "/api/secret" && a3168.method === _k(53)) {
    if (!a3170.KV) {
      return g({
        error: "این عملیات نیازمند KV است"
      }, 400);
    }
    let a3657 = await F(a3168);
    if (a3657.action === "pass") {
      let a3658 = String(a3657.value || "").trim();
      if (a3658.length < 5 || a3658.length > 64) {
        return g({
          error: "رمز باید ۵ تا ۶۴ کاراکتر باشد"
        }, 400);
      }
      try {
        const a3660 = {
          panelPass: a3658
        };
        await W(a3170, Object.assign({}, a3171, a3660));
      } catch (a3661) {
        return g({
          error: J(a3661)
        }, 500);
      }
      const a3659 = {
        ok: true
      };
      return g(a3659);
    }
    if (a3657.action === "subtoken") {
      return g({
        error: "تغییر توکن اشتراک مدیر قفل شده است"
      }, 403);
    } else {
      return g({
        error: "unknown action"
      }, 400);
    }
  }
  if (a3176 === "/api/geoip" && a3168.method === _k(53)) {
    let a3662 = await F(a3168);
    let a3663 = Array.isArray(a3662.hosts) ? a3662.hosts.map(Y).filter(Boolean).slice(0, 40) : [];
    let a3664 = {};
    await Promise.all(a3663.map(async function (a3665) {
      a3664[a3665] = await ka(a3665);
    }));
    return g({
      ok: true,
      geo: a3664
    });
  }
  if (a3176 === "/api/proxytest" && a3168.method === _k(53)) {
    let a3669 = await F(a3168);
    let a3670 = me(Y(a3669[_k(160)]));
    if (!a3670.h) {
      return g({
        error: "empty"
      }, 400);
    }
    let a3671 = Date.now();
    try {
      const a3672 = {
        hostname: a3670.h,
        port: a3670.p || 443
      };
      let a3673 = Wa(a3672);
      await a3673.opened;
      try {
        a3673.close();
      } catch {}
      return g({
        ok: true,
        ms: Date.now() - a3671
      });
    } catch (a3674) {
      return g({
        ok: false,
        err: String(a3674 && a3674.message || a3674)
      });
    }
  }
  const a3179 = {
    connected: !!a3171.tgBot,
    bot: a3171.tgBotUser || null,
    admin: a3171.tgBotAdmin || 0,
    webhook: a3171.tgBotUrl || "",
    channel: a3171.telegram || z
  };
  if (a3176 === "/api/tgbot" && a3168.method === "GET") {
    return g(a3179);
  }
  if (a3176 === "/api/tgbot" && a3168.method === _k(53)) {
    if (!a3170.KV) {
      return g({
        error: "این عملیات نیازمند اتصال KV است"
      }, 400);
    }
    let a3682 = (await F(a3168)) || {};
    const a3683 = {
      drop_pending_updates: false
    };
    if (a3682.action === "disconnect") {
      if (a3171.tgBot) {
        await rt(a3171.tgBot, "deleteWebhook", a3683);
      }
      a3171.tgBot = "";
      a3171.tgBotSecret = "";
      a3171.tgBotHookToken = "";
      a3171.tgBotUser = null;
      a3171.tgBotUrl = "";
      a3171.tgBotAdmin = 0;
      await W(a3170, a3171);
      return g({
        ok: true,
        connected: false
      });
    }
    if (a3682.action === "reset-admin") {
      a3171.tgBotAdmin = 0;
      await W(a3170, a3171);
      return g({
        ok: true,
        admin: 0
      });
    }
    let a3684 = pa(a3682.token);
    if (!/^\d{2,}:[0-9A-Za-z_\-]{20,}$/.test(a3684)) {
      return g({
        error: "فرمت توکن درست نیست — توکن واقعی شکل 123456789:AAHxxx است و دونقطه دارد؛ آن را کامل و بدون تغییر از @BotFather کپی کنید"
      }, 400);
    }
    let a3685 = await rt(a3684, "getMe", {});
    if (!a3685.ok || !a3685.result) {
      return g({
        error: "تلگرام این توکن را قبول نکرد: " + (a3685.error || "نامشخص")
      }, 400);
    }
    let a3686 = pt(16);
    let a3687 = pt(24);
    let a3688 = a3169.origin + "/tgbot/" + a3686;
    let a3689 = await rt(a3684, "setWebhook", {
      url: a3688,
      secret_token: a3687,
      allowed_updates: [_k(29), "callback_query"],
      drop_pending_updates: true
    });
    const a3690 = {
      id: a3685.result.id,
      username: a3685.result.username || "",
      first_name: a3685.result.first_name || ""
    };
    if (a3689.ok) {
      a3171.tgBot = a3684;
      a3171.tgBotSecret = a3686;
      a3171.tgBotHookToken = a3687;
      a3171.tgBotUser = a3690;
      a3171.tgBotUrl = a3688;
      a3171.tgBotAdmin ||= 0;
      await W(a3170, a3171);
      if (a3171.tgBotAdmin) {
        a3173.waitUntil(rt(a3684, "sendMessage", {
          chat_id: a3171.tgBotAdmin,
          text: "✅ ربات پنل GOD مجدداً وصل شد.\nبرای وضعیت پنل /status بزنید."
        }));
      }
      return g({
        ok: true,
        connected: true,
        bot: a3171.tgBotUser,
        webhook: a3688,
        admin: a3171.tgBotAdmin || 0
      });
    } else {
      return g({
        error: "ثبت webhook ناموفق بود: " + (a3689.error || "نامشخص")
      }, 400);
    }
  }
  return g({
    error: _k(221)
  }, 404);
}
async function qa(a3727, a3728, a3729) {
  let a3731 = await ce(a3729);
  let a3732 = a3728.pathname.slice(7);
  if (!a3731.tgBotSecret || a3732 !== a3731.tgBotSecret) {
    return new Response(_k(221), {
      status: 404
    });
  }
  let a3733 = a3727.headers.get("x-telegram-bot-api-secret-token") || "";
  if (a3731.tgBotHookToken && a3733 !== a3731.tgBotHookToken) {
    return new Response("forbidden", {
      status: 403
    });
  }
  if (a3727.method !== _k(53)) {
    return new Response("ok", {
      status: 200
    });
  }
  let a3734 = null;
  try {
    a3734 = await a3727.json();
  } catch {
    const a3754 = {
      ok: true
    };
    return g(a3754);
  }
  try {
    await Ka(a3729, a3731, a3734);
  } catch (a3758) {
    console.log("[god] tgbot err " + (a3758 && a3758.message || a3758));
  }
  const a3735 = {
    ok: true
  };
  return g(a3735);
}
var O = [{
  u: "godp_panel",
  t: "کانال رسمی GOD"
}];
var Xt = "pedy_hekmat";
var X = [{
  e: "👑",
  role: "سازنده",
  id: "pedy_hekmat"
}];
function v(a3759) {
  return String(a3759).replace(/[0-9]/g, function (a3763) {
    return "۰۱۲۳۴۵۶۷۸۹"[+a3763];
  });
}
function Aa(a3764) {
  a3764 = +a3764 || 0;
  if (a3764 >= 1073741824) {
    return v((a3764 / 1073741824).toFixed(2)) + " گیگابایت";
  } else if (a3764 >= 1048576) {
    return v((a3764 / 1048576).toFixed(1)) + " مگابایت";
  } else if (a3764 >= 1024) {
    return v((a3764 / 1024).toFixed(1)) + " کیلوبایت";
  } else {
    return v(a3764) + " بایت";
  }
}
function Ea(a3784) {
  try {
    return v(new Date(a3784 + 12600000).toISOString().slice(0, 10).replace(/-/g, _k(140)));
  } catch {
    return "—";
  }
}
function We(a3839) {
  return "tg_mem_" + a3839;
}
function Pa(a3855) {
  return !!a3855 && a3855.ok === 1 && a3855.ver === Xe;
}
function ja() {
  let a3951 = [];
  for (let a3960 = 0; a3960 < O.length; a3960 += 2) {
    a3951.push(O.slice(a3960, a3960 + 2).map(function (a3961) {
      return {
        text: "📢 " + a3961.t,
        url: "https://t.me/" + a3961.u
      };
    }));
  }
  const a3952 = {
    text: "✅ عضو شدم",
    callback_data: "joined"
  };
  const a3953 = {
    text: "🔄 بررسی مجدد",
    callback_data: "joined"
  };
  a3951.push([a3952, a3953]);
  return {
    inline_keyboard: a3951
  };
}
function Ra(a3962) {
  let a3964 = "🔐 <b>سلام " + Z(a3962) + " عزیز!</b>\n\n";
  a3964 += "برای ورود به ربات <b>GOD</b> باید واقعاً کانال رسمی عضو شوی:\n\n";
  O.forEach(function (a3988, a3989) {
    a3964 += v(a3989 + 1) + "️⃣ " + a3988.t + " — @" + a3988.u + _k(122);
  });
  a3964 += "\n⚠️ عضویت شما مستقیماً بررسی می‌شود — بدون عضویت واقعی کانال رسمی، دکمه‌ی «عضو شدم» عبور نمی‌کند.\n";
  a3964 += "\nبعد از عضویت، دکمه‌ی <b>«✅ عضو شدم»</b> را بزن.";
  return a3964;
}
function Ze(a3990, a3991) {
  const a3997 = {
    text: "🆘 پشتیبانی",
    callback_data: "support"
  };
  const a3998 = {
    text: "👥 سازندگان",
    callback_data: "builders"
  };
  let a3999 = [[a3997, a3998]];  const a4000 = {
    text: "📊 وضعیت پنل",
    callback_data: "status"
  };
  const a4001 = {
    text: "🆔 شناسه من",
    callback_data: "myid"
  };
  if (a3991) {
    a3999.push([{ text: "➕ ساخت کاربر", callback_data: "mkusr" }, { text: "👥 کاربران", callback_data: "ulist:0" }]);
    a3999.push([{ text: "🌐 نودها", callback_data: "bnodes" }, { text: "🧩 فرگمنت", callback_data: "bfrags" }]);
    a3999.push([a4000, a4001]);
  } else {
    a3999.push([{ text: "👤 حساب من", callback_data: "myacc" }]);
  }
  a3999.push([{
    text: "📢 کانال رسمی GOD",
    url: a3990.telegram || z
  }]);
  return {
    inline_keyboard: a3999
  };
}
function zt(a4002, a4003) {
  let a4007 = "✨ <b>سلام " + Z(a4002) + (a4003 ? " (مدیر)" : "") + " عزیز!</b>\n\n";
  a4007 += "به ربات رسمی <b>پنل GOD</b> خوش آمدی 🛡️\n\n";
  a4007 += "🆘 هر سوالی داشتی، پشتیبانی پاسخگو است\n\n";
  a4007 += "از منوی زیر انتخاب کن 👇";
  return a4007;
}
function nr(a4166) {
  let a4168 = String(a4166 || "");
  return a4168.indexOf("member list is inaccessible") > -1 || a4168.indexOf("not a member") > -1 || a4168.indexOf("chat not found") > -1;
}
async function Oa(a4179, a4180) {
  let a4182 = [];
  let a4183 = [];
  let a4184 = await Promise.all(O.map(function (a4204) {
    return rt(a4179, "getChatMember", {
      chat_id: _k(194) + a4204.u,
      user_id: a4180
    }).catch(function () {
      const a4205 = {
        ok: false,
        error: _k(142)
      };
      return a4205;
    });
  }));
  for (let a4206 = 0; a4206 < O.length; a4206++) {
    let a4207 = a4184[a4206];
    if (a4207.ok && a4207.result && a4207.result.status) {
      let a4208 = a4207.result.status;
      if (a4208 !== "member" && a4208 !== "administrator" && a4208 !== "creator") {
        a4182.push(O[a4206]);
      }
    } else {
      a4183.push({
        u: O[a4206].u,
        t: O[a4206].t,
        err: a4207.error || "",
        nc: nr(a4207.error)
      });
    }
  }
  const a4185 = {
    missing: a4182
  };
  a4185.failed = a4183;
  return a4185;
}
async function Ua(a4211, a4212) {
  let a4214 = await Promise.all(O.map(function (a4235) {
    return rt(a4211, "getChatMember", {
      chat_id: _k(194) + a4235.u,
      user_id: a4212
    }).catch(function () {
      const a4241 = {
        ok: false,
        error: _k(142)
      };
      return a4241;
    });
  }));
  return O.map(function (a4242, a4243) {
    let a4244 = a4214[a4243];
    if (a4244.ok && a4244.result && a4244.result.status) {
      let a4245 = a4244.result.status;
      let a4246 = a4245 === "member" || a4245 === "administrator" || a4245 === "creator";
      const a4247 = {
        u: a4242.u,
        ok: true,
        gate: true,
        member: a4246,
        status: a4245
      };
      return a4247;
    }
    return {
      u: a4242.u,
      ok: false,
      gate: false,
      nc: nr(a4244.error),
      err: a4244.error || ""
    };
  });
}
function Ha(a4251) {
  let a4253 = "🛠 <b>وضعیت اتصال ربات به کانال‌ها</b>\n\n";
  a4253 += "تا وقتی ربات داخل کانال رسمی اضافه نشود، تلگرام اجازه‌ی بررسی عضویت نمی‌دهد و گیت همه را بلاک می‌کند.\n\n";
  a4253 += "<b>راه اتصال (برای هر کانال ❌):</b>\n";
  a4253 += "1️⃣ کانال را باز کن → روی نام کانال بزن\n";
  a4253 += "2️⃣ «مدیریت کانال» → Administrators\n";
  a4253 += "3️⃣ «افزودن مدیر» → جستجو: @" + a4251 + _k(122);
  a4253 += "4️⃣ دسترسی‌ها پیش‌فرض بماند → ذخیره\n\n";
  a4253 += "بعد از هر کانال، دوباره <code>/gate</code> را بزن تا ✅ شود.";
  return a4253;
}
var Xe = 1;
var TGW = new Map();
function TGK(c) { return "w" + c; }
async function TGB(env, chatId) {
  try {
    const b = await kvGet(env, "tg_bind_" + chatId, null);
    if (!b || !b.uuid) return null;
    return (await I(env, true)).users.find(function (x) { return x.uuid === b.uuid; }) || null;
  } catch (e) { return null; }
}
async function TGU2(env, uuid) {
  const us = await I(env, true);
  const u = us.users.find(function (x) { return x.uuid === uuid; });
  return u ? { us: us, u: u } : null;
}
function TUkb(stt) {
  return { inline_keyboard: [
    [{ text: "🔄 به‌روزرسانی", callback_data: "myacc" }, { text: "📋 کانفیگ‌های من", callback_data: "mycfg" }],
    [{ text: "📖 راهنمای اتصال", callback_data: "guide" }],
    [{ text: "🎘 پشتیبانی", url: "https://t.me/" + Xt }],
    [{ text: "📢 کانال رسمی GOD", url: stt.telegram || z }]
  ] };
}
async function TGUI(env, stt, pub, u, showLinks, forUser) {
  let used = 0;
  try { const t = await nt(env, u.uuid); used = (t.up || 0) + (t.down || 0); } catch (e) {}
  let t2 = "👤 <b>" + Z(u.name) + "</b> " + (u.enabled === false ? "🔴 غیرفعال" : (u.expiry && Date.now() >= u.expiry ? "⏰ منقضی" : "🟢 فعال")) + "\n";
  t2 += "📊 حجم: " + (u.quota ? Aa(used) + " از " + Aa(u.quota) + " (" + v(Math.min(999, Math.round(used / u.quota * 100))) + "٪)" : Aa(used) + " — نامحدود") + "\n";
  t2 += "⏳ انقضا: " + (u.expiry ? Ea(u.expiry) + " (" + v(Math.max(0, Math.ceil((u.expiry - Date.now()) / 86400000))) + " روز)" : "بدون انقضا") + "\n";
  try {
    const gd = await godNodes(env);
    const nid = gd.assign[u.uuid];
    const nd = nid && gd.nodes.find(function (n) { return n.id === nid; });
    t2 += "🌐 نود: " + (nd ? Z(nd.name) + (nd.domain ? " (" + nd.domain + ")" : "") : "پنل اصلی") + "\n";
  } catch (e) {}
  if (showLinks) {
    t2 += "\n🔗 لینک اشتراک:\n<code>" + pub + "/sub?token=" + u.subToken + "</code>\n";
    if (stt.tgBotUser) t2 += forUser ? "\n🤖 لینک بات:\n<code>https://t.me/" + (stt.tgBotUser.username || stt.tgBotUser) + "?start=" + u.subToken + "</code>\n" : "\n🤖 لینک بات این کاربر — برای ارسال به خودش:\n<code>https://t.me/" + (stt.tgBotUser.username || stt.tgBotUser) + "?start=" + u.subToken + "</code>\n";
  }
  return t2;
}
function TUV(u, pg) {
  const id = u.uuid;
  return { inline_keyboard: [
    [{ text: "⏱ +۳۰ روز", callback_data: "uexp:" + id }, { text: "💾 +۱۰ گیگ", callback_data: "uqt:" + id }],
    [{ text: "⏱ تمدید دلخواه", callback_data: "uexpw:" + id }, { text: "💾 حجم دلخواه", callback_data: "uqtw:" + id }],
    [{ text: u.enabled === false ? "🟢 فعال‌سازی" : "🔴 غیرفعال", callback_data: "utog:" + id }, { text: "🧩 فرگمنت", callback_data: "ufrag:" + id }],
    [{ text: "🔗 لینک‌ها", callback_data: "ulnk:" + id }, { text: "🗑 حذف", callback_data: "udel:" + id }],
    [{ text: "← بازگشت", callback_data: "ulist:" + (pg || 0) }]
  ] };
}
async function TGWFIN(env, stt, pub, d, nid, send) {
  const us = await I(env, true);
  const nu = bt(d.name, null, {
    quota: Math.round((d.gb || 0) * 1073741824),
    expiry: d.days ? Date.now() + d.days * 86400000 : 0,
    speed: 0,
    maxConn: 10,
    ports: [],
    note: "ساخت با بات",
    operator: "",
    fp: "chrome"
  });
  us.users.push(nu);
  await lt(env, us);
  if (nid && nid !== "-") {
    try {
      const gd = await godNodes(env);
      if (gd.nodes.some(function (n) { return n.id === nid; })) {
        gd.assign[nu.uuid] = nid;
        await kvSet(env, "god_nodes", gd);
      }
    } catch (e) {}
  }
  try { nodesPush(env).catch(function () {}); } catch (e) {}
  const txt = "✅ <b>کاربر «" + Z(nu.name) + "» ساخته شد</b>\n\n" + (await TGUI(env, stt, pub, nu, true));
  return send(txt, { inline_keyboard: [[{ text: "👥 کاربران", callback_data: "ulist:0" }]] });
}
async function Ka(a4520, a4521, a4522) {
  let a4524 = a4521.tgBot;
  if (!a4524) {
    return;
  }
  let a4525 = a4522.message || a4522.edited_message;
  let a4526 = a4522.callback_query;
  let a4527 = 0;
  let a4528 = "";
  let a4529 = null;
  let a4530 = 0;
  if (a4525 && a4525.chat && a4525.chat.id > 0) {
    a4527 = a4525.chat.id;
    a4528 = String(a4525.text || "").trim();
    a4529 = a4525.from || null;
    a4530 = a4525.message_id || 0;
  } else if (a4526 && a4526.message && a4526.message.chat && a4526.message.chat.id > 0) {
    a4527 = a4526.message.chat.id;
    a4528 = String(a4526.data || "");
    a4529 = a4526.from || null;
    a4530 = a4526.message && a4526.message.message_id || 0;
  }
  if (!a4527) {
    return;
  }
  let a4531 = a4529 && (a4529.first_name || a4529.username) ? a4529.first_name || _k(194) + a4529.username : "دوست من";
  let a4532 = a4521.tgBotAdmin && a4527 === a4521.tgBotAdmin;
  let a4533 = "https://god-panel.workers.dev";
  try {
    let a5016 = new URL(a4521.tgBotUrl || "");
    if (a5016.hostname) {
      a4533 = "https://" + a5016.hostname;
    }
  } catch {}
  let a4534 = function (a5017, a5018) {
    return rt(a4524, a5017, a5018 || {});
  };
  let a4535 = function (a5019, a5020) {
    const a5021 = {
      is_disabled: true
    };
    return a4534("sendMessage", Object.assign({
      chat_id: a4527,
      text: a5019,
      parse_mode: "HTML",
      link_preview_options: a5021
    }, a5020 ? {
      reply_markup: a5020
    } : {}));
  };
  let a4536 = async function (a5023, a5024) {
    if (!a4530) {
      return a4535(a5023, a5024);
    }
    const a5025 = {
      is_disabled: true
    };
    let a5026 = await a4534("editMessageText", {
      chat_id: a4527,
      message_id: a4530,
      text: a5023,
      parse_mode: "HTML",
      link_preview_options: a5025,
      reply_markup: a5024 || undefined
    });
    if (a5026.ok) {
      return a5026;
    } else {
      return a4535(a5023, a5024);
    }
  };
  let a4537 = function (a5027, a5028) {
    if (a4526 && a4530) {
      return a4536(a5027, a5028);
    } else {
      return a4535(a5027, a5028);
    }
  };
  let a4538 = function (a5030, a5031) {
    if (a4526) {
      return a4534("answerCallbackQuery", {
        callback_query_id: a4526.id,
        text: a5030 || "",
        show_alert: !!a5031
      });
    } else {
      return null;
    }
  };
  let a4539 = Ze(a4521, a4532);
  let a4540 = Ra(a4531);
  let a4541 = ja();
  if (!a4521.tgBotAdmin) {
    if (a4526) {
      return a4538("اول یک پیام به ربات بفرست");
    } else {
      a4521.tgBotAdmin = a4527;
      await W(a4520, a4521);
      return a4535("🎉 خوش آمدی ادمین!\nاین ربات به پنل <b>GOD</b> وصل شد.\n\nمنوی کامل و دستورها:", Ze(a4521, true));
    }
  }
  let a4542 = true;
  if (!a4532) {
    let a5034 = await st(a4520, We(a4527), 1);
    a4542 = a5034.ok && Pa(a5034.v);
  }
  if (a4526) {
    if (!a4542) {
      if (a4528 === "joined") {
        let a5035 = await Oa(a4524, a4529 ? a4529.id : a4527);
        if (a5035.missing.length || a5035.failed.length) {
          let a5037 = "";
          if (a5035.missing.length) {
            a5037 += "⛔ هنوز عضو این کانال‌ها نشدی:\n";
            a5035.missing.forEach(function (a5040) {
              a5037 += "🔸 @" + a5040.u + _k(122);
            });
          }
          let a5038 = a5035.failed.filter(function (a5041) {
            return a5041.nc;
          });
          let a5039 = a5035.failed.filter(function (a5043) {
            return !a5043.nc;
          });
          if (a5038.length) {
            if (a5037) {
              a5037 += _k(122);
            }
            a5037 += "🛠 اتصال ربات به این کانال‌ها هنوز توسط مدیر کامل نشده — به‌زودی فعال می‌شود:\n";
            a5038.forEach(function (a5045) {
              a5037 += "🔸 @" + a5045.u + _k(122);
            });
          }
          if (a5039.length) {
            if (a5037) {
              a5037 += _k(122);
            }
            a5037 += "⏳ بررسی عضویت در این کانال‌ها موقتاً ممکن نشد:\n";
            a5039.forEach(function (a5046) {
              a5037 += "🔸 @" + a5046.u + _k(122);
            });
          }
          a5037 += "\nلطفاً بعداً دوباره «✅ عضو شدم» را بزن.";
          await a4538("⛔ تأیید نشد");
          return a4535(a5037, a4541);
        }
        await a4538("عضویت تأیید شد ✅");
        try {
          if (a4520.KV) {
            E(_k(68));
            await a4520.KV.put(We(a4527), JSON.stringify({
              ok: 1,
              ver: Xe,
              at: Date.now()
            }));
          }
        } catch (a5047) {
          R(a5047);
        }
        {
          const __jb = await TGB(a4520, a4527);
          if (__jb && !a4532) {
            return a4536("🔗 <b>حساب شما متصل شد!</b>\n\n" + (await TGUI(a4520, a4521, a4533, __jb, true, true)), TUkb(a4521));
          }
        }
        return a4536(zt(a4531, a4532), a4539);
      }
      return a4538("⛔ اول باید عضو کانال رسمی شوی!");
    }
    if (a4528 === "joined") {
      await a4538("قبلاً تأیید شده ✅");
      {
        const __jb2 = await TGB(a4520, a4527);
        if (__jb2 && !a4532) {
          return a4537("🔗 <b>حساب شما متصل شد!</b>\n\n" + (await TGUI(a4520, a4521, a4533, __jb2, true, true)), TUkb(a4521));
        }
      }
      return a4537(zt(a4531, a4532), a4539);
    }
    if (a4528 === "menu") {
      await a4538("");
      return a4537(zt(a4531, a4532), a4539);
    }
    if (a4528 === "myacc" || a4528 === "mycfg" || a4528.indexOf("mcf:") === 0) {
      await a4538("");
      const __u = await TGB(a4520, a4527);
      if (!__u) {
        return a4537("🔗 حساب شما هنوز به ربات وصل نیست.\nلینک شخصی‌ای که مدیر برایتان فرستاده را در تلگرام باز کنید یا دستور <code>/start لینک-شخصی</code> را بفرستید.", TUkb(a4521));
      }
      if (a4528 === "myacc") {
        let __mt = await TGUI(a4520, a4521, a4533, __u, true, true);
        __mt = __mt.replace("👤 <b>", "🙋 <b>");
        __mt = __mt.replace("📊 حجم:", "📊 حجم اشتراک شما:");
        __mt = __mt.replace("⏳ انقضا:", "⏳ اعتبار تا:");
        __mt += "\n🔄 برای دیدن جدیدترین وضعیت، دکمه «به‌روزرسانی» را بزنید.";
        return a4537(__mt, TUkb(a4521));
      }
      let __ls = [];
      const __host = new URL(a4533).hostname;
      try { const __geo4 = await _godGeo4(a4521); __ls = Fe(__u, a4521, __host, __geo4); } catch (e) {}
      try {
        const __gd = await godNodes(a4520);
        const __nd = __gd.assign[__u.uuid] && __gd.nodes.find(function (n) { return n.id === __gd.assign[__u.uuid]; });
        if (__nd) {
          const __pub = __nd.domain || __nd.host;
          const __rx = new RegExp(__host.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
          __ls = __ls.map(function (l) { return l.replace(__rx, __pub); });
        }
      } catch (e) {}
      if (!__ls.length) {
        return a4537("📋 هنوز کانفیگی برای حساب شما ساخته نشده.\nلینک اشتراک را در نرم‌افزار ایمپورت کنید یا با پشتیبانی در تماس باشید.", TUkb(a4521));
      }
      __ls.sort(function (a, b) {
        const __na = a.split("#")[1] || "";
        const __nb = b.split("#")[1] || "";
        return __na.localeCompare(__nb, "en", { numeric: true });
      });
      const __PP = 5;
      const __np = Math.max(1, Math.ceil(__ls.length / __PP));
      const __pg = Math.min(__np - 1, Math.max(0, a4528.indexOf("mcf:") === 0 ? parseInt(a4528.split(":")[1]) || 0 : 0));
      const __sl = __ls.slice(__pg * __PP, __pg * __PP + __PP);
      let __t3 = "📋 <b>کانفیگ‌های شما</b>\n" + v(__ls.length) + " لینک — صفحه " + v(__pg + 1) + " از " + v(__np) + "\n\n";
      __t3 += __sl.map(function (l, ix) {
        const __nm = (l.split("#")[1] || "کانفیگ " + v(__pg * __PP + ix + 1)).slice(0, 60);
        return "▫️ <b>" + Z(__nm) + "</b>\n<code>" + Z(l) + "</code>";
      }).join("\n\n");
      try {
        const __gp = await godProfile(a4520);
        if (__gp.users[String(__u.uuid).toLowerCase()]) __t3 += "\n\n🧩 این حساب در حالت فرگمنت است — برای دریافت کانفیگ دقیق از لینک اشتراک استفاده کنید.";
      } catch (e) {}
      const __kb5 = { inline_keyboard: [] };
      const __nv = [];
      if (__pg > 0) __nv.push({ text: "▶︎ قبلی", callback_data: "mcf:" + (__pg - 1) });
      if (__pg < __np - 1) __nv.push({ text: "بعدی ◂", callback_data: "mcf:" + (__pg + 1) });
      if (__nv.length) __kb5.inline_keyboard.push(__nv);
      __kb5.inline_keyboard = __kb5.inline_keyboard.concat(TUkb(a4521).inline_keyboard);
      return a4537(__t3, __kb5);
    }
    if (a4528 === "status") {
      if (!a4532) {
        return a4538("⛔ فقط برای مدیر پنل");
      }
      await a4538("در حال محاسبه…");
      let a5051 = await I(a4520, true);
      let a5052 = await Mt(a4520);
      let a5053 = 0;
      Object.keys(a5052.p || {}).forEach(function (a5056) {
        a5053 += a5052.p[a5056];
      });
      try {
        const aNL1 = await nodesPullLive(a4520);
        Object.keys(aNL1).forEach(function (aNId) {
          const aLV1 = (aNL1[aNId] || {}).live || {};
          Object.keys(aLV1).forEach(function (aNu) { a5053 += (aLV1[aNu].conns || 0); });
        });
      } catch (aNE1) {}
      let a5054 = 0;
      let a5055 = 0;
      a5051.users.forEach(function (a5057) {
        if (a5057.enabled === false || a5057.expiry && Date.now() >= a5057.expiry) {
          a5055++;
        } else {
          a5054++;
        }
      });
      return a4535("📊 <b>وضعیت پنل GOD</b>\n👥 کاربران: " + v(a5051.users.length) + " نفر (فعال: " + v(a5054) + " — منقضی/خاموش: " + v(a5055) + ")\n🟢 متصل الان: " + v(a5053) + " نفر" + "\n☁️ موتور: Cloudflare Workers", a4539);
    }
    if (a4528 === "myid") {
      return a4534("answerCallbackQuery", {
        callback_query_id: a4526.id,
        text: "شناسه شما: " + a4527,
        show_alert: true
      });
    }
    if (a4528 === "support") {
      await a4538("");
      return a4537("🆘 <b>پشتیبانی ربات GOD</b>\n\nبرای گزارش مشکل یا هر سوالی، فقط از طریق آیدی زیر با ما در ارتباط باش:\n\n👤 <code>@" + Xt + "</code>\n\n⏰ معمولاً خیلی سریع پاسخ می‌دهیم.", {
        inline_keyboard: [[{
          text: "✉️ پیام به پشتیبانی",
          url: "https://t.me/" + Xt
        }], [{
          text: "🏠 منوی اصلی",
          callback_data: "menu"
        }]]
      });
    }
    if (a4528 === "builders") {
      await a4538("");
      let msg = "👑 <b>سازنده پنل GOD</b>\n\nساخته شده توسط گاد\n💬 ارتباط مستقیم: @" + Xt;
      return a4537(msg, {
        inline_keyboard: [[{
          text: "✉️ ارتباط با سازنده",
          url: "https://t.me/" + Xt
        }], [{
          text: "🏠 منوی اصلی",
          callback_data: "menu"
        }]]
      });
    }
    if (a4528 === "guide") {
      await a4538("");
      return a4537("\uD83D\uDCD6 <b>\u0631\u0627\u0647\u0646\u0645\u0627\u06CC \u0633\u0631\u06CC\u0639 \u0627\u062A\u0635\u0627\u0644</b>\n\n1\uFE0F\u20E3 \u06CC\u06A9\u06CC \u0627\u0632 \u0628\u0631\u0646\u0627\u0645\u0647\u200C\u0647\u0627 \u0631\u0627 \u0646\u0635\u0628 \u06A9\u0646:\n\uD83E\uDD16 \u0627\u0646\u062F\u0631\u0648\u06CC\u062F: V2Box / Hiddify / v2rayNG\n\uD83C\uDF4E \u0622\u06CC\u0641\u0648\u0646: V2Box / Streisand\n\uD83D\uDCBB \u0648\u06CC\u0646\u062F\u0648\u0632: V2rayN / Hiddify\n\n2\uFE0F\u20E3 \u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9 \u0631\u0627 \u0627\u0632 \xAB\uD83D\uDCCB \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0645\u0646\xBB \u06A9\u067E\u06CC \u06A9\u0646\n3\uFE0F\u20E3 \u062F\u0631 \u0628\u0631\u0646\u0627\u0645\u0647: + \u2192 \xABImport from clipboard\xBB\n4\uFE0F\u20E3 \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646 \u0648 \u0648\u0635\u0644 \u0634\u0648 \uD83D\uDE80", {
        inline_keyboard: [[{
          text: "🏠 منوی اصلی",
          callback_data: "menu"
        }]]
      });
    }
    if (!a4532) {
      return a4538("⛔ فقط مدیر پنل");
    }
    if (a4528 === "mkusr") {
      TGW.delete(TGK(a4527));
      TGW.set(TGK(a4527), { k: "mk", st: 1, d: {} });
      await a4538("");
      return a4535("➕ <b>ساخت کاربر جدید</b>\n\n¹️⃣ نام کاربری؟\n(۳ تا ۳۲ حرف انگلیسی، عدد یا . _ -)");
    }
    if (a4528.indexOf("nsel:") === 0) {
      const __w2 = TGW.get(TGK(a4527));
      if (!__w2 || __w2.k !== "mk" || __w2.st !== 4) return a4538("");
      TGW.delete(TGK(a4527));
      await a4538("در حال ساخت…");
      return TGWFIN(a4520, a4521, a4533, __w2.d, a4528.slice(5), a4535);
    }
    if (a4528.indexOf("ulist:") === 0) {
      await a4538("");
      const __pg = Math.max(0, parseInt(a4528.split(":")[1]) || 0);
      const __us2 = (await I(a4520, true)).users || [];
      const __PP = 6;
      const __np = Math.max(1, Math.ceil(__us2.length / __PP));
      const __sl = __us2.slice(__pg * __PP, __pg * __PP + __PP);
      let __t4 = "👥 <b>کاربران</b> (" + v(__us2.length) + " نفر — صفحه " + v(__pg + 1) + "/" + v(__np) + ")\n\nبرای مدیریت روی نام بزنید:";
      const __kb4 = { inline_keyboard: __sl.map(function (x) { return [{ text: (x.enabled === false ? "🔴 " : "🟢 ") + x.name, callback_data: "uv:" + x.uuid + ":" + __pg }]; }) };
      if (!__sl.length) __t4 += "\nکاربری نیست.";
      const __nav = [];
      if (__pg > 0) __nav.push({ text: "▶︎ قبلی", callback_data: "ulist:" + (__pg - 1) });
      if (__pg < __np - 1) __nav.push({ text: "بعدی ◂︎", callback_data: "ulist:" + (__pg + 1) });
      if (__nav.length) __kb4.inline_keyboard.push(__nav);
      __kb4.inline_keyboard.push([{ text: "🏠 منوی اصلی", callback_data: "menu" }]);
      return a4537(__t4, __kb4);
    }
    if (a4528.indexOf("uv:") === 0) {
      await a4538("");
      const __p3 = a4528.split(":");
      const __r3 = await TGU2(a4520, __p3[1]);
      if (!__r3) return a4537("⛔ کاربر پیدا نشد.", { inline_keyboard: [[{ text: "← کاربران", callback_data: "ulist:0" }]] });
      return a4537(await TGUI(a4520, a4521, a4533, __r3.u, false), TUV(__r3.u, parseInt(__p3[2]) || 0));
    }
    if (a4528.indexOf("uexp:") === 0) {
      await a4538("");
      const __r4 = await TGU2(a4520, a4528.slice(5));
      if (!__r4) return a4538("کاربر یافت نشد");
      const __b4 = __r4.u.expiry && __r4.u.expiry > Date.now() ? __r4.u.expiry : Date.now();
      __r4.u.expiry = __b4 + 30 * 86400000;
      await lt(a4520, __r4.us);
      try { nodesPush(a4520).catch(function () {}); } catch (e) {}
      return a4537(await TGUI(a4520, a4521, a4533, __r4.u, false) + "\n✅ ۳۰ روز تمدید شد.", TUV(__r4.u, 0));
    }
    if (a4528.indexOf("uqt:") === 0) {
      await a4538("");
      const __r5 = await TGU2(a4520, a4528.slice(4));
      if (!__r5) return a4538("کاربر یافت نشد");
      __r5.u.quota = Math.min(1000000000000000, (__r5.u.quota || 0) + 10 * 1073741824);
      await lt(a4520, __r5.us);
      try { nodesPush(a4520).catch(function () {}); } catch (e) {}
      return a4537(await TGUI(a4520, a4521, a4533, __r5.u, false) + "\n✅ ۱۰ گیگابایت اضافه شد.", TUV(__r5.u, 0));
    }
    if (a4528.indexOf("uexpw:") === 0) {
      TGW.set(TGK(a4527), { k: "exp", u: a4528.slice(6) });
      await a4538("");
      return a4535("⏱ چند روز تمدید شود؟ (عدد بفرست)");
    }
    if (a4528.indexOf("uqtw:") === 0) {
      TGW.set(TGK(a4527), { k: "qt", u: a4528.slice(5) });
      await a4538("");
      return a4535("💾 چند گیگابایت اضافه شود؟ (عدد بفرست)");
    }
    if (a4528.indexOf("utog:") === 0) {
      await a4538("");
      const __r6 = await TGU2(a4520, a4528.slice(5));
      if (!__r6) return a4538("کاربر یافت نشد");
      __r6.u.enabled = __r6.u.enabled === false;
      await lt(a4520, __r6.us);
      try { nodesPush(a4520).catch(function () {}); } catch (e) {}
      return a4537(await TGUI(a4520, a4521, a4533, __r6.u, false) + "\n✅ تغییر وضعیت ذخیره شد.", TUV(__r6.u, 0));
    }
    if (a4528.indexOf("ufrag:") === 0) {
      const __r7 = await TGU2(a4520, a4528.slice(6));
      if (!__r7) return a4538("کاربر یافت نشد");
      const __gf = await godProfile(a4520);
      const __fid = String(__r7.u.uuid).toLowerCase();
      if (__gf.users[__fid]) {
        delete __gf.users[__fid];
        await a4538("فرگمنت خاموش شد");
      } else {
        __gf.users[__fid] = true;
        await a4538("فرگمنت روشن شد");
      }
      await kvSet(a4520, _k(239), { cfg: __gf.cfg, users: __gf.users });
      return a4537((await TGUI(a4520, a4521, a4533, __r7.u, false)) + "\n🧩 فرگمنت این کاربر: " + (__gf.users[__fid] ? "🟢 روشن" : "🔴 خاموش"), TUV(__r7.u, 0));
    }
    if (a4528.indexOf("ulnk:") === 0) {
      await a4538("");
      const __r8 = await TGU2(a4520, a4528.slice(5));
      if (!__r8) return a4538("کاربر یافت نشد");
      return a4537(await TGUI(a4520, a4521, a4533, __r8.u, true), TUV(__r8.u, 0));
    }
    if (a4528.indexOf("udel:") === 0) {
      await a4538("");
      const __id5 = a4528.slice(5);
      return a4537("⚠️ کاربر <b>" + Z((await TGU2(a4520, __id5) || {}).u ? (await TGU2(a4520, __id5)).u.name : "?") + "</b> و همه داده‌هاش حذف شود؟", { inline_keyboard: [[{ text: "🗑 حذف قطعی", callback_data: "udelok:" + __id5 }], [{ text: "لغو", callback_data: "uv:" + __id5 + ":0" }]] });
    }
    if (a4528.indexOf("udelok:") === 0) {
      const __id6 = a4528.slice(7);
      const __r9 = await TGU2(a4520, __id6);
      if (!__r9) return a4538("کاربر یافت نشد");
      const __nm5 = __r9.u.name;
      __r9.us.users.splice(__r9.us.users.indexOf(__r9.u), 1);
      await lt(a4520, __r9.us);
      try { await a4520.KV.delete("usage_" + __r9.u.uuid); } catch (e) {}
      try {
        const __gd5 = await godNodes(a4520);
        if (__gd5.assign[__r9.u.uuid]) {
          delete __gd5.assign[__r9.u.uuid];
          await kvSet(a4520, "god_nodes", __gd5);
        }
      } catch (e) {}
      try { nodesPush(a4520).catch(function () {}); } catch (e) {}
      await a4538("حذف شد");
      return a4535("✅ کاربر «" + Z(__nm5) + "» کاملاً حذف شد.", { inline_keyboard: [[{ text: "👥 کاربران", callback_data: "ulist:0" }]] });
    }
    if (a4528 === "bnodes") {
      await a4538("");
      const __gd6 = await godNodes(a4520);
      let __t6 = "🌐 <b>نودها</b> (" + v(__gd6.nodes.length) + ")\n\n";
      __gd6.nodes.forEach(function (n) {
        const __uc = Object.keys(__gd6.assign).filter(function (k) { return __gd6.assign[k] === n.id; }).length;
        __t6 += "• <b>" + Z(n.name) + "</b> — " + v(__uc) + " کاربر\n  " + Z(n.host) + (n.domain ? "\n  ★ دامنه عمومی: " + n.domain : "") + "\n";
      });
      if (!__gd6.nodes.length) __t6 += "نودی ثبت نشده — از پنل وب اضافه کنید.";
      const __kb6 = { inline_keyboard: __gd6.nodes.map(function (n) { return [{ text: "➡️ منتقل همه به «" + n.name + "»", callback_data: "nmov:" + n.id }]; }) };
      __kb6.inline_keyboard.push([{ text: "🔄 همگام‌سازی", callback_data: "nsync" }, { text: "📡 پینگ همه", callback_data: "nping" }]);
      __kb6.inline_keyboard.push([{ text: "🏠 منوی اصلی", callback_data: "menu" }]);
      return a4537(__t6, __kb6);
    }
    if (a4528 === "nsync") {
      await a4538("در حال همگام‌سازی…");
      const __pa = await nodesPush(a4520);
      const __pb = await nodesPull(a4520);
      return a4537("🔄 همگام‌سازی انجام شد\n⏩ push: " + v(Object.keys(__pa).length) + " نود\n🧪 pull: " + v(Object.keys(__pb).length) + " نود", { inline_keyboard: [[{ text: "← نودها", callback_data: "bnodes" }]] });
    }
    if (a4528 === "nping") {
      await a4538("پینگ همه نودها…");
      const __gd7 = await godNodes(a4520);
      const __out = {};
      await Promise.all(__gd7.nodes.map(async function (n) {
        const __pr = await nodeCall(n, "/_my/api/node/ping", "GET");
        __out[n.name] = __pr.ok;
      }));
      let __t7 = "📡 <b>نتیجه پینگ</b>\n\n";
      Object.keys(__out).forEach(function (k) { __t7 += (__out[k] ? "🟢" : "🔴") + " " + Z(k) + "\n"; });
      if (!__gd7.nodes.length) __t7 += "نودی نیست.";
      return a4537(__t7, { inline_keyboard: [[{ text: "← نودها", callback_data: "bnodes" }]] });
    }
    if (a4528.indexOf("nmov:") === 0) {
      await a4538("");
      const __nid2 = a4528.slice(5);
      const __gd8 = await godNodes(a4520);
      const __nd8 = __gd8.nodes.find(function (n) { return n.id === __nid2; });
      if (!__nd8) return a4538("نود یافت نشد");
      return a4537("⚠️ همه کاربران به «" + Z(__nd8.name) + "» منتقل شوند؟", { inline_keyboard: [[{ text: "✅ بله، منتقل کن", callback_data: "nmovok:" + __nid2 }], [{ text: "لغو", callback_data: "bnodes" }]] });
    }
    if (a4528.indexOf("nmovok:") === 0) {
      await a4538("منتقل می‌کنم…");
      const __nid3 = a4528.slice(7);
      const __gd9 = await godNodes(a4520);
      if (!__gd9.nodes.some(function (n) { return n.id === __nid3; })) return a4538("نود یافت نشد");
      const __us5 = (await kvGet(a4520, "panel_users", { users: [] })).users || [];
      __us5.forEach(function (u) { __gd9.assign[u.uuid] = __nid3; });
      await kvSet(a4520, "god_nodes", __gd9);
      const __sr = await nodesPush(a4520);
      return a4537("✅ " + v(__us5.length) + " کاربر منتقل شد و سینک شد (" + v(Object.keys(__sr).length) + " نود)", { inline_keyboard: [[{ text: "← نودها", callback_data: "bnodes" }]] });
    }
    if (a4528 === "bfrags") {
      await a4538("");
      const __gp2 = await godProfile(a4520);
      const __fc = Object.keys(__gp2.users).filter(function (k) { return __gp2.users[k]; }).length;
      return a4537("🧩 <b>فرگمنت</b>\n\n🣪 پیش‌فرض: <code>" + Z(String(__gp2.cfg).slice(0, 120)) + "</code>\n👥 کاربران با فرگمنت روشن: " + v(__fc) + " نفر\n\n💡 برای روشن/خاموش کردن فرگمنت هر کاربر: کارت کاربر ← 🧩", { inline_keyboard: [[{ text: "👥 کاربران", callback_data: "ulist:0" }], [{ text: "🏠 منوی اصلی", callback_data: "menu" }]] });
    }
    return a4538("");
  }
  let a4543 = a4528.replace(/[\u06F0-\u06F9]/g, function (a5092) {
    return String.fromCharCode(a5092.charCodeAt(0) - 1776 + 48);
  });
  if (a4528.indexOf("/start") === 0 || a4528.indexOf("/menu") === 0) {
    const __pl = a4528.slice(6).trim();
    let __bu = null;
    if (__pl && !a4532) {
      const __us = (await I(a4520, true)).users || [];
      __bu = __us.find(function (x) { return x.subToken === __pl; }) || __us.find(function (x) { return x.uuid === __pl; });
      if (__bu) {
        try { await kvSet(a4520, "tg_bind_" + a4527, { uuid: __bu.uuid, at: Date.now() }); } catch (e) {}
      }
    }
    if (!a4542) {
      return a4535(a4540, a4541);
    }
    if (__bu && !a4532) {
      return a4535("🔗 <b>حساب شما متصل شد!</b>\n\n" + (await TGUI(a4520, a4521, a4533, __bu, true, true)), TUkb(a4521));
    }
    return a4535(zt(a4531, a4532), a4539);
  }
  if (!a4542) {
    return a4535(a4540, a4541);
  }
  if (!a4526 && TGW.has(TGK(a4527))) {
    const __w = TGW.get(TGK(a4527));
    if (__w.k === "mk") {
      if (__w.st === 1) {
        const __nm = a4543.trim();
        if (!/^[A-Za-z0-9_.-]{3,32}$/.test(__nm)) {
          return a4535("⛔ نام نامعتبر: ۳ تا ۳۲ حرف انگلیسی/عدد/._-\nدوباره بفرست:");
        }
        const __dup = (await I(a4520, true)).users.some(function (x) { return x.name === __nm; });
        if (__dup) {
          return a4535("⛔ این نام قبلاً ثبت شده — نام دیگری بفرست:");
        }
        __w.d.name = __nm;
        __w.st = 2;
        return a4535("²️⃣ حجم (گیگابایت)؟\nعدد بفرست — ۰ = نامحدود");
      }
      if (__w.st === 2) {
        const __g = parseFloat(a4543);
        if (isNaN(__g) || __g < 0 || __g > 1000000) {
          return a4535("⛔ عدد معتبر (۰ تا ۱۰۰۰۰۰۰) بفرست:");
        }
        __w.d.gb = __g;
        __w.st = 3;
        return a4535("³️⃣ مدت اعتبار (روز)؟\nعدد بفرست — ۰ = بدون انقضا");
      }
      if (__w.st === 3) {
        const __d4 = parseFloat(a4543);
        if (isNaN(__d4) || __d4 < 0 || __d4 > 3660) {
          return a4535("⛔ روز معتبر (۰ تا ۳۶۶۰) بفرست:");
        }
        __w.d.days = Math.round(__d4);
        __w.st = 4;
        const __gd = await godNodes(a4520);
        if (__gd.nodes.length) {
          const __rows = __gd.nodes.map(function (n) { return [{ text: "🌐 " + n.name, callback_data: "nsel:" + n.id }]; });
          __rows.push([{ text: "بدون نود (پنل اصلی)", callback_data: "nsel:-" }]);
          return a4535("⁴️⃣ کاربر به کدام نود وصل شود؟", { inline_keyboard: __rows });
        }
        TGW.delete(TGK(a4527));
        return TGWFIN(a4520, a4521, a4533, __w.d, "-", a4535);
      }
    }
    if (__w.k === "exp") {
      TGW.delete(TGK(a4527));
      const __d5 = Math.round(parseFloat(a4543));
      if (isNaN(__d5) || __d5 <= 0 || __d5 > 3660) return a4535("⛔ عدد روز معتبر بفرست (مثلاً ۳۰).");
      const __r = await TGU2(a4520, __w.u);
      if (!__r) return a4535("⛔ کاربر پیدا نشد.");
      const __base = __r.u.expiry && __r.u.expiry > Date.now() ? __r.u.expiry : Date.now();
      __r.u.expiry = __base + __d5 * 86400000;
      await lt(a4520, __r.us);
      try { nodesPush(a4520).catch(function () {}); } catch (e) {}
      return a4535("✅ «" + Z(__r.u.name) + "» تمدید شد — انقضای جدید: " + Ea(__r.u.expiry), { inline_keyboard: [[{ text: "← کارت کاربر", callback_data: "uv:" + __r.u.uuid + ":0" }]] });
    }
    if (__w.k === "qt") {
      TGW.delete(TGK(a4527));
      const __g5 = parseFloat(a4543);
      if (isNaN(__g5) || __g5 <= 0 || __g5 > 1000000) return a4535("⛔ عدد گیگابایت معتبر بفرست.");
      const __r2 = await TGU2(a4520, __w.u);
      if (!__r2) return a4535("⛔ کاربر پیدا نشد.");
      __r2.u.quota = Math.min(1000000000000000, (__r2.u.quota || 0) + Math.round(__g5 * 1073741824));
      await lt(a4520, __r2.us);
      try { nodesPush(a4520).catch(function () {}); } catch (e) {}
      return a4535("✅ «" + Z(__r2.u.name) + "» شارژ شد — حجم کل: " + Aa(__r2.u.quota), { inline_keyboard: [[{ text: "← کارت کاربر", callback_data: "uv:" + __r2.u.uuid + ":0" }]] });
    }
  }
  if (a4528.indexOf("/gate") === 0) {
    if (!a4532) {
      return a4535("⛔ این دستور فقط برای مدیر پنل است.");
    }
    let a5102 = await Ua(a4524, a4527);
    let a5103 = 0;
    let a5104 = "";
    a5102.forEach(function (a5105) {
      if (a5105.ok) {
        a5103++;
        a5104 += "✅ @" + a5105.u + " — بررسی فعال" + (a5105.member ? " — عضویت تو هم تأیید شد" : " — ⚠️ تو عضو این کانال نیستی!") + _k(122);
      } else if (a5105.nc) {
        a5104 += "❌ @" + a5105.u + " — ربات به کانال اضافه نشده (گیت همه را بلاک می‌کند)\n";
      } else {
        a5104 += "⚠️ @" + a5105.u + " — خطای بررسی: " + Z(String(a5105.err || "").slice(0, 60)) + _k(122);
      }
    });
    if (a5103 < O.length) {
      a5104 = "🔗 کانال‌های آماده: " + v(a5103) + " از " + v(O.length) + "\n\n" + a5104 + _k(122) + Ha(a4521.tgBotUser || "GOD_bot");
    } else {
      a5104 = "🎉 همه‌ی کانال‌ها متصل‌اند (" + v(a5103) + _k(140) + v(O.length) + ") — گیت فعال و سالم است\n\n" + a5104;
    }
    return a4535(a5104, a4539);
  }
  if (a4528.indexOf("/status") === 0) {
    if (!a4532) {
      return a4535("⛔ این دستور فقط برای مدیر پنل است.");
    }
    let a5107 = await I(a4520, true);
    let a5108 = await Mt(a4520);
    let a5109 = 0;
    Object.keys(a5108.p || {}).forEach(function (a5112) {
      a5109 += a5108.p[a5112];
    });
    try {
      const aNL2 = await nodesPullLive(a4520);
      Object.keys(aNL2).forEach(function (aNId) {
        const aLV2 = (aNL2[aNId] || {}).live || {};
        Object.keys(aLV2).forEach(function (aNu) { a5109 += (aLV2[aNu].conns || 0); });
      });
    } catch (aNE2) {}
    let a5110 = 0;
    let a5111 = 0;
    a5107.users.forEach(function (a5113) {
      if (a5113.enabled === false || a5113.expiry && Date.now() >= a5113.expiry) {
        a5111++;
      } else {
        a5110++;
      }
    });
    return a4535("📊 <b>وضعیت پنل GOD</b>\n👥 کاربران: " + v(a5107.users.length) + " نفر (فعال: " + v(a5110) + " — منقضی/خاموش: " + v(a5111) + ")\n🟢 متصل الان: " + v(a5109) + " نفر" + "\n☁️ موتور: Cloudflare Workers", a4539);
  }
  if (a4528.indexOf("/config") === 0) {
    if (!a4532) {
      return a4535("⛔ این دستور فقط برای مدیر پنل است.");
    }
    let a5114 = a4528.split(/\s+/)[1] || "";
    let a5115 = (await I(a4520, true)).users.find(function (a5116) {
      return a5116.name === a5114;
    });
    if (a5115) {
      return a4535("📡 لینک اشتراک <b>" + Z(a5115.name) + "</b>:\n<code>" + a4533 + "/sub?token=" + a5115.subToken + "</code>", {
        inline_keyboard: [[{
          text: "📄 صفحه‌ی اشتراک",
          url: a4533 + "/sub?token=" + a5115.subToken + "&web=1"
        }]]
      });
    } else {
      return a4535("کاربری با نام <b>" + Z(a5114) + "</b> پیدا نشد.\nمثال درست: <code>/config tst</code>");
    }
  }
  if (a4528.indexOf("/announce") === 0) {
    if (!a4532) {
      return a4535("⛔ این دستور فقط برای مدیر پنل است.");
    }
    let a5140 = a4528.replace("/announce", "").trim();
    let a5141 = await getGodState(a4520);
    if (a5140 && a5140 !== "off") {
      a5141.announce = {
        on: true,
        text: a5140.slice(0, 300),
        at: Date.now()
      };
      await saveGodState(a4520, a5141);
      return a4535("📣 اعلان ثبت شد و بالای پنل و صفحه اشتراک نمایش داده می‌شود:\n" + Z(a5140));
    } else {
      a5141.announce = {
        on: false,
        text: "",
        at: 0
      };
      await saveGodState(a4520, a5141);
      return a4535("📣 اعلان خاموش شد.");
    }
  }
  if (a4528.indexOf("/maint") === 0) {
    if (!a4532) {
      return a4535("⛔ این دستور فقط برای مدیر پنل است.");
    }
    let a5142 = a4528.replace("/maint", "").trim();
    let a5143 = await getGodState(a4520);
    if (a5142 && a5142 !== "off") {
      a5143.maint = {
        on: true,
        text: a5142.slice(0, 300),
        at: Date.now()
      };
      await saveGodState(a4520, a5143);
      return a4535("🛠 حالت تعمیر روشن شد. برای خاموش کردن: <code>/maint off</code>");
    } else {
      a5143.maint = {
        on: false,
        text: "",
        at: 0
      };
      await saveGodState(a4520, a5143);
      return a4535("🛠 حالت تعمیر خاموش شد — پنل عادی است.");
    }
  }
  if (a4528.indexOf("/backup") === 0) {
    if (!a4532) {
      return a4535("⛔ این دستور فقط برای مدیر پنل است.");
    }
    await a4535("📦 در حال ساخت بکاپ کامل پنل…");
    try {
      let a5145 = await godBackupAll(a4520);
      let a5146 = new FormData();
      a5146.append("chat_id", String(a4527));
      a5146.append("document", new Blob([a5145], {
        type: _k(99)
      }), "god-backup-" + new Date().toISOString().slice(0, 10) + ".json");
      let a5147 = await fetch(_k(139) + a4524 + "/sendDocument", {
        method: _k(53),
        body: a5146
      });
      if (a5147.ok) {
        return a4535("✅ بکاپ کامل ارسال شد (" + v(a5145.length) + " بایت).\nبرای بازگرداندن، فایل را از «ابزارها → بکاپ و بازیابی کامل» آپلود کن.");
      }
      return a4535("❌ ارسال فایل به تلگرام ناموفق بود.");
    } catch (a5148) {
      return a4535("❌ خطا در ساخت بکاپ: " + Z(a5148 && a5148.message || a5148));
    }
  }
  if (a4528.indexOf("/help") === 0) {
    let a5117 = "📖 <b>راهنمای ربات GOD</b>\n\n";
    a5117 += "/start — شروع و منوی اصلی\n/menu — منوی اصلی\n\n";
    if (a4532) {
      a5117 += "\n<b>دستورهای مدیر:</b>\n/status — وضعیت پنل (کاربران، متصلین، نسخه)\n/config &lt;نام&gt; — لینک اشتراک یک کاربر\n/gate — وضعیت اتصال ربات به کانال رسمی\n/announce &lt;متن&gt; — ثبت اعلان (بدون متن یا off = خاموش)\n/maint &lt;متن&gt; — حالت تعمیر (off = خاموش)\n/backup — بکاپ کامل به همین چت\n";
    }
    a5117 += "\n🆘 پشتیبانی: @" + Xt;
    return a4535(a5117, a4539);
  }
  return a4535("🤔 پیامت را متوجه نشدم — از منوی زیر استفاده کن:", a4539);
}
var Wt = null;
function Fa() {
  Wt ||= crypto.subtle.digest(_k(232), ft.encode(Ie)).then(function (a5125) {
    return _k(211) + _t(new Uint8Array(a5125)).slice(0, 32) + _k(211);
  });
  return Wt;
}
async function or(a5126) {
  let a5128 = await Fa();
  let a5129 = "no-cache, must-revalidate";
  let a5130 = a5126.headers.get(_k(234));
  if (a5130 && a5130 === a5128) {
    return new Response(null, {
      status: 304,
      headers: {
        etag: a5128,
        [_k(235)]: a5129
      }
    });
  } else {
    return new Response(Ie, {
      headers: {
        [_k(54)]: _k(236),
        [_k(235)]: a5129,
        etag: a5128,
        "x-frame-options": "DENY",
        "referrer-policy": "no-referrer"
      }
    });
  }
}
var $a = async (a5134, a5135, a5136) => {
  await sr();
  Dr(a5135);
  Hr();
  Be(a5135, a5136);
  let a5138;
  try {
    a5138 = new URL(a5134.url);
  } catch {
    return new Response("bad request", {
      status: 400
    });
  }
  try {
    if (a5138.pathname === "/health") {
      if (a5138.searchParams.get("dbg") === "do") {
        let a5221 = Date.now();
        let a5222 = false;
        let a5223 = "";
        let a5224 = null;
        let a5225 = null;
        try {
          let a5226 = ht(a5135);
          a5222 = !!a5226;
          if (a5226) {
            a5224 = await (await a5226.fetch(_k(117))).json();
            a5225 = await (await a5226.fetch("https://do/acquire?uuid=__dbg__&max=2")).json();
            if (a5225 && a5225.token) {
              await a5226.fetch(_k(116) + encodeURIComponent(a5225.token));
            }
          }
        } catch (a5227) {
          a5223 = String(a5227 && a5227.message || a5227);
        }
        return g({
          ok: true,
          dbg: "do",
          stubOk: a5222,
          err: a5223,
          snap: a5224,
          acq: a5225,
          ms: Date.now() - a5221
        });
      }
      if (a5138.searchParams.get("dbg") === "doreset") {
        let a5228 = "";
        try {
          let a5230 = ht(a5135);
          if (a5230) {
            await a5230.fetch("https://do/reset");
          }
        } catch (a5233) {
          a5228 = String(a5233 && a5233.message || a5233);
        }
        const a5229 = {
          ok: !a5228,
          reset: !a5228,
          err: a5228
        };
        return g(a5229);
      }
      return g({
        ok: true,
        app: It,
        version: N,
        time: Date.now(),
        colo: a5134.cf && a5134.cf.colo || ""
      });
    }
    if ((a5134.headers.get("upgrade") || "").toLowerCase() === "websocket") {
      return De(a5134, a5135, a5136);
    }
    if (a5138.pathname.indexOf("/tgbot/") === 0) {
      return await qa(a5134, a5138, a5135);
    }
    let a5219 = await ce(a5135);
    let a5220 = await I(a5135);
    if (a5138.pathname === "/sub" || a5138.pathname.indexOf(_k(220)) === 0) {
      return await $e(a5134, a5138, a5135, a5219, a5220);
    } else if (a5138.pathname.indexOf("/api/") === 0) {
      return await Qe(a5134, a5138, a5135, a5219, a5220, a5136);
    } else if (a5138.pathname === _k(140) || a5138.pathname === "/panel" || a5138.pathname === "/index.html") {
      return or(a5134);
    } else if (a5138.pathname === "/favicon.ico") {
      return new Response(null, {
        status: 204
      });
    } else {
      return new Response("Not Found", {
        status: 404
      });
    }
  } catch (a5234) {
    console.log("[god] fatal " + (a5234 && a5234.message || a5234));
    return g({
      error: "internal error"
    }, 500);
  }
};
function sr() {
  return Promise.resolve();
}
sr().catch(function () {});
const a2 = {
  fetch: $a
};
var sn = a2;
// ==================== لایه امکانات اختصاصی GOD ====================
// ابزارهای کمکی پاسخ JSON و ذخیره‌سازی امن در KV
const JSON_HEADERS = {
  [_k(54)]: 'application/json; charset=utf-8'
};
function jout(obj, status) {
  return new Response(JSON.stringify(obj), {
    status: status || 200,
    headers: JSON_HEADERS
  });
}
async function readBody(req) {
  try {
    return await req.json();
  } catch (e) {
    return {};
  }
}
async function kvGet(env, key, dflt) {
  if (!env || !env.KV) return dflt;
  try {
    const v = await env.KV.get(key);
    if (v == null) return dflt;
    return JSON.parse(v);
  } catch (e) {
    return dflt;
  }
}
async function kvSet(env, key, val) {
  if (!env || !env.KV) return false;
  try {
    await env.KV.put(key, JSON.stringify(val));
    return true;
  } catch (e) {
    return false;
  }
}
function randToken(n) {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let s = '';
  const rb = new Uint8Array(n || 24);
  crypto.getRandomValues(rb);
  for (let i = 0; i < rb.length; i++) s += chars[rb[i] % chars.length];
  return s;
}
// بررسی نشست ادمین از طریق کوکی پنل اصلی
async function isAdmin(req, env, ctx, originalFetch) {
  try {
    const sub = new Request(new URL('/api/session', req.url), {
      method: 'GET',
      headers: req.headers
    });
    const r = await originalFetch.call(null, sub, env, ctx);
    const j = await r.json();
    return !!(j && j.authed);
  } catch (e) {
    return false;
  }
}
const DEFAULT_GOD_STATE = {
  maint: {
    on: false,
    text: '',
    at: 0
  },
  announce: {
    on: false,
    text: '',
    at: 0
  },
  kill: {
    on: false,
    savedEnabled: {},
    at: 0
  },
  aiRate: {}
};
// خواندن و ذخیره وضعیت اختصاصی پنل (اعلان و حالت تعمیر)
/* تبدیل امن رشته UTF-8 به Base64 (برای هدر Profile-Title) */
function guB64(str) {
  const b = ft.encode(String(str));
  let out = "";
  for (let i = 0; i < b.length; i++) out += String.fromCharCode(b[i]);
  return btoa(out);
}
/* ================= وارپ کلادفلر (WARP over WireGuard) — فاز ۱ =================
   اکانت جدا برای هر کاربر با API غیررسمی کلادفلر (POST /v0a4005/reg) + KV؛
   فال‌باک کلید دستی (wg.conf)؛ لینک wireguard:// به انتهای ساب هر کاربر تزریق می‌شود */
var WARP_KV = "warp_accounts";
var WARP_API = "https://api.cloudflareclient.com/v0a4005/reg";
var WARP_PUB = "bmXOC+F1FxEMF9dyiK2H5/1SUtzH0JuVo51h2wPfgyo=";
var WARP_EP_DEF = "engage.cloudflareclient.com:2408";
function u8b64(u8) {
  let s = "";
  for (let i = 0; i < u8.length; i++) s += String.fromCharCode(u8[i]);
  return btoa(s);
}
async function wgKeygen() {
  const kp = await crypto.subtle.generateKey({ name: "X25519" }, true, ["deriveBits"]);
  const privRaw = new Uint8Array(await crypto.subtle.exportKey("pkcs8", kp.privateKey)).slice(-32);
  const pubRaw = new Uint8Array(await crypto.subtle.exportKey("raw", kp.publicKey));
  return { priv: u8b64(privRaw), pub: u8b64(pubRaw) };
}
var WARP_RETRIES = [800, 2000, 3800];
async function warpRegister() {
  const keys = await wgKeygen();
  const body = {
    install_id: "",
    fcm_token: "",
    tos: new Date(Date.now() - 30 * 86400000).toISOString(),
    type: "Android",
    model: "PC",
    locale: "en_US",
    warp_enabled: true,
    key: keys.pub
  };
  let lastErr = null;
  for (let att = 0; att <= WARP_RETRIES.length; att++) {
    if (att > 0) {
      await new Promise(function (rs) {
        setTimeout(rs, WARP_RETRIES[att - 1]);
      });
    }
    try {
      const r = await fetch(WARP_API, {
        method: "POST",
        headers: { "User-Agent": "insomnia/13.0.2", "Content-Type": "application/json" },
        body: JSON.stringify(body)
      });
      if (r.ok) {
        const j = await r.json();
        const cfg = j.config || {};
        const intf = cfg.interface || {};
        const addr = intf.addresses || {};
        const peer = (cfg.peers && cfg.peers[0]) || {};
        return {
          priv: keys.priv,
          pub: keys.pub,
          deviceId: j.id || "",
          token: j.token || "",
          client_id: cfg.client_id || "",
          v4: addr.v4 || "172.16.0.2/32",
          v6: addr.v6 || "",
          peerPub: peer.public_key || WARP_PUB,
          endpoint: WARP_EP_DEF,
          created: Date.now()
        };
      }
      lastErr = new Error("WARP API " + r.status + (r.status === 429 ? " (سهمیهٔ لحظه‌ای API — چند لحظه بعد دوباره)" : ""));
      if (r.status === 429 || r.status >= 500) continue;
      break;
    } catch (e8) {
      lastErr = e8;
      continue;
    }
  }
  throw lastErr || new Error("WARP API failed");
}
async function warpRevoke(token, id) {
  const hd = { "User-Agent": "insomnia/13.0.2", "Content-Type": "application/json" };
  if (id) {
    try {
      const r1 = await fetch(WARP_API + "/" + id, { method: "DELETE", headers: Object.assign({ Authorization: "Bearer " + token }, hd) });
      if (r1.ok || r1.status === 204) return true;
    } catch (e1) {}
  }
  if (token) {
    try {
      const r2 = await fetch(WARP_API + "/" + token, { method: "DELETE", headers: hd });
      if (r2.ok || r2.status === 204) return true;
    } catch (e2) {}
  }
  return false;
}
async function warpAll(env) {
  if (!env.KV) return {};
  try {
    return await env.KV.get(WARP_KV, "json") || {};
  } catch (e3) {
    return {};
  }
}
async function warpPut(env, o) {
  await env.KV.put(WARP_KV, JSON.stringify(o));
}
function warpParseManual(txt) {
  const t = String(txt || "");
  const pk = (t.match(/PrivateKey\s*=\s*([A-Za-z0-9+/=]{40,50})/) || [])[1];
  if (!pk) return null;
  const addrs = [];
  const re = /Address\s*=\s*(\S+)/g;
  let m;
  while ((m = re.exec(t))) addrs.push(m[1]);
  const ep = (t.match(/Endpoint\s*=\s*(\S+)/) || [])[1] || "";
  const mtxt = (t.match(/MTU\s*=\s*(\d+)/) || [])[1] || "1280";
  return { priv: pk.trim(), pub: "", deviceId: "", token: "", client_id: "", v4: addrs[0] || "172.16.0.2/32", v6: addrs[1] || "", peerPub: WARP_PUB, endpoint: ep, mtu: mtxt, manual: true, created: Date.now() };
}
function warpLink(acc, remark, epOverride, awg) {
  const ep = String(epOverride || acc.endpoint || WARP_EP_DEF);
  const hi = ep.lastIndexOf(":");
  const host = hi > 0 ? ep.slice(0, hi) : ep;
  const port = hi > 0 ? ep.slice(hi + 1) : "2408";
  const v4r = String(acc.v4 || "172.16.0.2/32");
  const v4c = v4r.indexOf("/") > 0 ? v4r : v4r + "/32";
  /* فرمت استاندارد لینک وایرگارد: کلید خصوصی در userinfo + پارامترهای lowercase (NekoBox/Hiddify/Streisand/v2rayN) */
  let u = "wireguard://" + encodeURIComponent(acc.priv) + "@" + host + ":" + port + "?address=" + encodeURIComponent(v4c);
  if (acc.v6) {
    const v6r = String(acc.v6);
    u += "&ipv6=" + encodeURIComponent(v6r.indexOf("/") > 0 ? v6r : v6r + "/128");
  }
  u += "&publickey=" + encodeURIComponent(acc.peerPub || WARP_PUB);
  if (acc.client_id) u += "&reserved=" + encodeURIComponent(acc.client_id);
  u += "&mtu=1280&keepalive=25";
  if (awg) {
    u += "&jc=" + WARP_AWG_DEF.jc + "&jmin=" + WARP_AWG_DEF.jmin + "&jmax=" + WARP_AWG_DEF.jmax + "&s1=" + WARP_AWG_DEF.s1 + "&s2=" + WARP_AWG_DEF.s2 + "&h1=" + WARP_AWG_DEF.h1 + "&h2=" + WARP_AWG_DEF.h2 + "&h3=" + WARP_AWG_DEF.h3 + "&h4=" + WARP_AWG_DEF.h4;
  }
  u += "#" + encodeURIComponent(remark);
  return u;
}
async function warpAccountFor(env, user, st) {
  let acc = null;
  if (st.warpMode !== "manual" && env.KV) {
    const all = await warpAll(env);
    acc = all[user.uuid];
    if (!acc && st.warpMode === "auto") {
      try {
        acc = await warpRegister();
        all[user.uuid] = acc;
        await warpPut(env, all);
      } catch (e4) {
        acc = null;
      }
    }
  }
  if (!acc && st.warpManualConf) {
    try {
      acc = warpParseManual(st.warpManualConf);
    } catch (e5) {}
  }
  return acc;
}
/* لینک‌های per-endpoint حذف شد — وارپ فقط با دانلود فایل از ساب ارائه می‌شود (نام فایل‌ها کوتاه ASCII) */
/* ---------- فاز ۲: نویز AmneziaWG + Xray، بیلدر زیپ، QR ---------- */
var WARP_AWG_DEF = { jc: 5, jmin: 50, jmax: 100, s1: 0, s2: 0, h1: 1, h2: 2, h3: 3, h4: 4 };
var WARP_KNOCK = { mode: "quic", count: [10, 15], size: [5, 10], delay: [1, 1] };
function warpReservedDec(acc) {
  if (!acc.client_id) return undefined;
  try {
    const raw = atob(acc.client_id);
    const out = [];
    for (let i = 0; i < raw.length; i++) out.push(raw.charCodeAt(i));
    return out;
  } catch (e7) {
    return undefined;
  }
}
function warpConfText(acc, ep, awg) {
  const v4 = String(acc.v4 || "172.16.0.2/32");
  const v4c = v4.indexOf("/") > 0 ? v4 : v4 + "/32";
  const lines = ["[Interface]", "PrivateKey = " + acc.priv, "Address = " + v4c + (acc.v6 ? ", " + String(acc.v6).split("/")[0] : ""), "DNS = 1.1.1.1", "MTU = 1280"];
  if (awg) {
    lines.push("Jc = " + WARP_AWG_DEF.jc, "Jmin = " + WARP_AWG_DEF.jmin, "Jmax = " + WARP_AWG_DEF.jmax, "S1 = " + WARP_AWG_DEF.s1, "S2 = " + WARP_AWG_DEF.s2, "H1 = " + WARP_AWG_DEF.h1, "H2 = " + WARP_AWG_DEF.h2, "H3 = " + WARP_AWG_DEF.h3, "H4 = " + WARP_AWG_DEF.h4);
  }
  lines.push("", "[Peer]", "PublicKey = " + (acc.peerPub || WARP_PUB), "AllowedIPs = 0.0.0.0/0, ::/0", "Endpoint = " + ep, "PersistentKeepalive = 25");
  return lines.join("\n") + "\n";
}
function warpXrayConf(acc, ep) {
  const addr = [String(acc.v4 || "172.16.0.2/32").split("/")[0]];
  if (acc.v6) addr.push(String(acc.v6).split("/")[0]);
  const rv = warpReservedDec(acc);
  const st = {
    secretKey: acc.priv,
    address: addr,
    reserved: rv,
    peers: [{ publicKey: acc.peerPub || WARP_PUB, endpoint: ep, keepAlive: 25 }],
    wnoise: WARP_KNOCK.mode,
    wnoisecount: WARP_KNOCK.count,
    wpayloadsize: WARP_KNOCK.size,
    wnoisedelay: WARP_KNOCK.delay
  };
  if (!rv) delete st.reserved;
  return {
    log: { loglevel: "warning" },
    inbounds: [{ tag: "socks-in", listen: "127.0.0.1", port: 10808, protocol: "socks", settings: { auth: "noauth", udp: true }, sniffing: { enabled: true, destOverride: ["http", "tls", "quic"] } }],
    outbounds: [
      { tag: "GODP-warp", protocol: "wireguard", settings: st },
      { tag: "direct", protocol: "freedom", settings: {} }
    ]
  };
}
function warpBuildFiles(acc, userName, eps, pro) {
  const nm = String(userName).replace(/[^A-Za-z0-9_-]/g, "") || "user";
  const files = [];
  const rd = ["کانفیگ‌های وارپ گادپنل — کاربر: " + nm, "تاریخ: " + new Date().toISOString(), ""];
  if (pro) {
    eps.forEach(function (ep, i) {
      files.push({ name: nm + "-WP" + (i + 1) + ".conf", content: warpConfText(acc, ep, true) });
      files.push({ name: nm + "-WP" + (i + 1) + ".json", content: JSON.stringify(warpXrayConf(acc, ep), null, 2) });
    });
    rd.push("- فایل‌های -WP*.conf : AmneziaWG با نویز (Jc=" + WARP_AWG_DEF.jc + "، Jmin=" + WARP_AWG_DEF.jmin + "، Jmax=" + WARP_AWG_DEF.jmax + "، H1..H4) — فقط کلاینت‌های سازگار با AmneziaWG", "- فایل‌های -WP*.json : کانفیگ Xray با اوت‌باند wireguard + نویز knocker (" + WARP_KNOCK.mode + ") — Xray-core جدید / NekoBox / Hiddify (SOCKS روی 127.0.0.1:10808)", "- این زیپ فقط پرو است؛ وایرگارد عادی را از بخش وارپ صفحهٔ اشتراک دانلود کنید");
  } else {
    eps.forEach(function (ep, i) {
      files.push({ name: nm + "-W" + (i + 1) + ".conf", content: warpConfText(acc, ep, false) });
    });
    rd.push("- فایل‌های -W*.conf : وایرگارد عادی — هر اندپوینت یک فایل (در اپ WireGuard یا Amnezia ایمپورت کنید)", "- این زیپ فقط وایرگارد عادی است؛ حالت Pro (نویز) را از بخش وارپ پرو صفحهٔ اشتراک دانلود کنید");
  }
  rd.push("- لینک‌های wireguard:// همین کاربر در صفحهٔ اشتراک او هم هست (بخش وارپ و وارپ پرو)", "- اگر یک اندپوینت وصل نشد، فایل اندپوینت بعدی را امتحان کنید؛ UDP از سمت سرور تست نمی‌شود.");
  files.push({ name: "README.txt", content: rd.join("\n") + "\n" });
  return files;
}
var WARP_CRCT = (function () {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1;
    t[n] = c;
  }
  return t;
})();
function warpCrc32(u8) {
  let c = 0xFFFFFFFF;
  for (let i = 0; i < u8.length; i++) c = WARP_CRCT[(c ^ u8[i]) & 0xFF] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}
function warpZipBytes(files) {
  const enc = new TextEncoder();
  const body = [];
  const central = [];
  let offset = 0;
  const u16 = function (v) { return [v & 255, (v >> 8) & 255]; };
  const u32 = function (v) { return [v & 255, (v >>> 8) & 255, (v >>> 16) & 255, (v >>> 24) & 255]; };
  files.forEach(function (f) {
    const nameB = enc.encode(f.name);
    const dataB = enc.encode(f.content);
    const crc = warpCrc32(dataB);
    const lh = new Uint8Array(30 + nameB.length);
    lh.set([0x50, 0x4b, 0x03, 0x04], 0);
    lh.set(u16(20), 4);
    lh.set(u16(0x0800), 6);
    lh.set(u16(0), 8);
    lh.set(u16(0), 10);
    lh.set(u16(0x5821), 12);
    lh.set(u32(crc), 14);
    lh.set(u32(dataB.length), 18);
    lh.set(u32(dataB.length), 22);
    lh.set(u16(nameB.length), 26);
    lh.set(u16(0), 28);
    lh.set(nameB, 30);
    body.push(lh);
    body.push(dataB);
    const ch = new Uint8Array(46 + nameB.length);
    ch.set([0x50, 0x4b, 0x01, 0x02], 0);
    ch.set(u16(20), 4);
    ch.set(u16(20), 6);
    ch.set(u16(0x0800), 8);
    ch.set(u16(0), 10);
    ch.set(u16(0), 12);
    ch.set(u16(0x5821), 14);
    ch.set(u32(crc), 16);
    ch.set(u32(dataB.length), 20);
    ch.set(u32(dataB.length), 24);
    ch.set(u16(nameB.length), 28);
    ch.set(u16(0), 30);
    ch.set(u16(0), 32);
    ch.set(u16(0), 34);
    ch.set(u16(0), 36);
    ch.set(u32(0), 38);
    ch.set(u32(offset), 42);
    ch.set(nameB, 46);
    central.push(ch);
    offset += lh.length + dataB.length;
  });
  let cdSize = 0;
  central.forEach(function (c) { cdSize += c.length; });
  const eocd = new Uint8Array(22);
  eocd.set([0x50, 0x4b, 0x05, 0x06], 0);
  eocd.set(u16(0), 4);
  eocd.set(u16(0), 6);
  eocd.set(u16(files.length), 8);
  eocd.set(u16(files.length), 10);
  eocd.set(u32(cdSize), 12);
  eocd.set(u32(offset), 16);
  eocd.set(u16(0), 20);
  const out = new Uint8Array(offset + cdSize + 22);
  let p = 0;
  body.forEach(function (c) { out.set(c, p); p += c.length; });
  central.forEach(function (c) { out.set(c, p); p += c.length; });
  out.set(eocd, p);
  return out;
}
function warpZip(files) {
  return u8b64(warpZipBytes(files));
}
/* شروع تاریخ انقضا از اولین اتصال: اولین اتصال/ترافیک واقعی، holdMs را به expiry تبدیل می‌کند */
async function holdActivate(env, uuid) {
  const us = await I(env, true);
  const u = us.users.find(x => x.uuid === uuid);
  if (!u || !(u.holdMs > 0)) return false;
  u.expiry = Date.now() + u.holdMs;
  u.holdMs = 0;
  u.holdBase = 0;
  try { await lt(env, us); } catch (e) { return false; }
  return true;
}
/* بکاپ ۱۰۰٪ پنل: همه کلیدهای KV به‌همراه مصرف زنده همه کاربران (حتی کاربران نود) */
async function godBackupAll(env) {
  const keys = ["panel_users", "panel_settings", "panel_user", "god_nodes", "god_node_stats", "god_day", _k(239), "god_state"];
  const dump = { app: It, version: N, kind: "god-full-backup", at: Date.now(), kv: {}, kv_keys: keys.slice() };
  for (const k of keys) {
    dump.kv[k] = await kvGet(env, k, null);
  }
  dump.kv.usages = {};
  try {
    if (env.KV) {
      let cursor;
      do {
        const page = await env.KV.list({ prefix: _k(59), cursor: cursor });
        const rows = await Promise.all((page.keys || []).map(async k => [k.name, await kvGet(env, k.name, null)]));
        rows.forEach(r2 => {
          dump.kv_keys.push(r2[0]);
          dump.kv.usages[r2[0]] = r2[1];
        });
        cursor = page.list_complete ? undefined : page.cursor;
      } while (cursor);
    }
  } catch (e) {}
  try {
    if (env.D1) {
      const r7 = await env.D1.prepare('SELECT uuid, up, down, f FROM usage').all();
      ((r7 && r7.results) || []).forEach(function (r8) {
        const k7 = _k(59) + r8.uuid;
        dump.kv_keys.push(k7);
        dump.kv.usages[k7] = { up: r8.up || 0, down: r8.down || 0, f: r8.f || 0 };
      });
    }
  } catch (e) {}
  return JSON.stringify(dump);
}

async function getGodState(env) {
  const s = await kvGet(env, 'god_state', null);
  if (!s) return JSON.parse(JSON.stringify(DEFAULT_GOD_STATE));
  return Object.assign({}, JSON.parse(JSON.stringify(DEFAULT_GOD_STATE)), s);
}
async function saveGodState(env, s) {
  s._updatedAt = Date.now();
  await kvSet(env, 'god_state', s);
}
// محاسبه خلاصه آمار کاربران برای صفحه وضعیت و ناظر
function statusPageHTML(state) {
  const maintOn = state.maint && state.maint.on;
  const status = maintOn ? 'under-maintenance' : 'operational';
  const color = maintOn ? '#ef4444' : '#22c55e';
  const title = maintOn ? '🛠 در حال تعمیر' : '🟢 سرویس برقرار است';
  const msg = maintOn ? state.maint.text || 'در حال تعمیر و به‌روزرسانی. لطفاً چند دقیقه بعد دوباره تلاش کنید.' : 'همه‌ی سرویس‌ها به‌درستی کار می‌کنند.';
  return `<!doctype html>
<html lang="fa" dir="rtl"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>وضعیت سرویس — GOD PANEL</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css">
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{min-height:100vh;display:flex;align-items:center;justify-content:center;
  background:radial-gradient(circle at 30% 20%, #1a0a2a, #050018);
  font-family:'Vazirmatn',system-ui,sans-serif;color:#efe6ff;padding:20px}
.card{max-width:480px;width:100%;text-align:center;
  background:rgba(28,12,55,.72);border:1px solid rgba(168,85,247,.3);
  border-radius:24px;padding:36px 24px;backdrop-filter:blur(20px);
  box-shadow:0 18px 60px rgba(0,0,0,.6),0 0 0 1px rgba(168,85,247,.15)}
.logo{font-size:48px;margin-bottom:8px}
.title{font-size:22px;font-weight:800;background:linear-gradient(135deg,#fbbf24,#a855f7);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:4px}
.sub{font-size:12px;color:#a896c8;letter-spacing:3px;margin-bottom:24px}
.dot{display:inline-block;width:14px;height:14px;border-radius:50%;background:${color};box-shadow:0 0 14px ${color};margin-left:6px;vertical-align:middle}
.status{font-size:18px;font-weight:700;margin-bottom:12px}
.msg{font-size:13.5px;color:#c4b8e0;line-height:1.7;margin-bottom:24px}
.footer{font-size:11px;color:#7a6890;margin-top:18px;border-top:1px solid rgba(168,85,247,.15);padding-top:14px}
.btn{display:inline-block;background:linear-gradient(135deg,#7c3aed,#a855f7);color:#fff;text-decoration:none;padding:10px 22px;border-radius:12px;font-size:13px;margin-top:8px}
</style></head>
<body>
<div class="card">
  <div class="logo"></div>
  <div class="title">GOD</div>
  <div class="sub">W O L F &nbsp; E M P I R E</div>
  <div class="status"><span class="dot"></span>${title}</div>
  <div class="msg">${msg}</div>
  <a class="btn" href="https://t.me/godp_panel">عضویت در کانال رسمی</a>
  <div class="footer">ساخته‌شده با قدرت توسط گاد <br>Powered by GOD PANEL</div>
</div>
<script>setTimeout(function(){location.reload();},30000);</script>
</body></html>`;
}
const PROFILE_DEF = _k(238);
async function godProfile(env) {
  const d = await kvGet(env, _k(239), null);
  return {
    cfg: d && typeof d.cfg === _k(30) && d.cfg ? d.cfg : PROFILE_DEF,
    users: d && d.users && typeof d.users === _k(104) ? d.users : {}
  };
}
function profileXf(g) {
  if (!g || !Object.keys(g.users).length) return null;
  let enc;
  try {
    enc = encodeURIComponent(JSON.stringify(JSON.parse(g.cfg)));
  } catch (_7n) {
    return null;
  }
  const rx = new RegExp(_k(240), _k(47));
  return function (_7o) {
    return _7o.replace(rx, function (_7p, _7q, _7r, _7s) {
      if (!g.users[_7r.toLowerCase()] || new RegExp(_k(241), "").test(_7q)) return _7p;
      return _7q + (_7q.indexOf(_k(88)) === -1 ? _k(88) : _k(89)) + _k(242) + enc + (_7s || '');
    });
  };
}
// ==================== مدیریت مولتی‌نود (توزیع کاربران روی چند ورکر) ====================
async function godNodes(env) {
  const d = await kvGet(env, 'god_nodes', null);
  return d && Array.isArray(d.nodes) ? {
    nodes: d.nodes,
    assign: d.assign || {}
  } : {
    nodes: [],
    assign: {}
  };
}
function nodeHostClean(h) {
  return String(h || '').trim().replace(/^https?:\/\//i, '').replace(/[\/?#].*$/, '').toLowerCase();
}
function secEq(a, b) {
  a = String(a || '');
  b = String(b || '');
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
async function nodeCall(node, path, method, body, tmo) {
  const ctl = new AbortController();
  const tm = setTimeout(function () {
    ctl.abort();
  }, tmo || 8000);
  try {
    const r = await fetch('https://' + node.host + path, {
      method: method,
      headers: {
        'authorization': _k(75) + node.secret,
        [_k(54)]: _k(99)
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: ctl.signal
    });
    const j = await r.json().catch(function () {
      return {};
    });
    return {
      ok: r.ok && j.ok !== false,
      status: r.status,
      j: j
    };
  } catch (e) {
    return {
      ok: false,
      status: 0,
      j: {
        error: String(e && e.message || e)
      }
    };
  } finally {
    clearTimeout(tm);
  }
}
function nodeErr(r) {
  return r.j && r.j.error || (r.status === 401 ? 'رمز نود اشتباه است' : r.status ? _k(141) + r.status : 'عدم اتصال');
}
// ارسال فهرست کاربران به نودهای متصل
var _godD1 = null;
var _godD1kv = null;
var _godD1ready = false;
var _godD1broken = false;
var _godD1brokenAt = 0;
var _godD1bootP = null;
var _godD1pend = {};
var _godD1cache = {};
var _godD1cacheAt = {};
var _godD1flushed = {};
var _godD1lastFlush = 0;
var _godD1flushing = null;
var _kvHotLast = {};
var _kvHotPend = {};
/* fix-13: شمارنده سهمیه روزانه D1 — ردیف‌های خواندن/نوشتن امروز (با ماندگاری در جدول state و تاریخچه ۷ روزه) */
var _godD1q = { d: '', rowsRead: 0, rowsWritten: 0, saved: 0, hist: [] };
function _godD1QTick() {
  const t = new Date().toISOString().slice(0, 10);
  if (_godD1q.d !== t) {
    if (_godD1q.d) {
      _godD1q.hist.push({ d: _godD1q.d, rowsRead: _godD1q.rowsRead, rowsWritten: _godD1q.rowsWritten });
      _godD1q.hist = _godD1q.hist.slice(-7);
    }
    _godD1q.d = t;
    _godD1q.rowsRead = 0;
    _godD1q.rowsWritten = 0;
  }
}
function _godD1QReset() {
  const n = new Date();
  return Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate() + 1) - n.getTime();
}
/* fix-11: ترکیب KV + D1 — کلیدهای پرتعداد (usage_* و god_day و panel_stats) وقتی D1 متصل باشد در دیتابیس با افزایش اتمی
   نوشته می‌شوند (flush هر ۶۰ ثانیه یا ۴۰ مورد) و خواندن‌ها با کش کوتاه از D1 پاس می‌شوند؛ در نتیجه سهمیه روزانه KV
   برای مترینگ مصرف نمی‌شود. بدون D1 همان محافظ سهمیه fix-10 روی KV فعال است. کلیدهای حیاتی (کاربران/تنظیمات/نودها)
   همیشه بدون تاخیر pass-through می‌شوند. بوت: ساخت خودکار جداول + مهاجرت یک‌باره داده‌های قدیمی از KV. */
function _godD1Boot() {
  if (_godD1ready) return Promise.resolve();
  if (_godD1broken) {
    if (Date.now() - _godD1brokenAt < 300000) return Promise.resolve();
    _godD1broken = false;
  }
  if (_godD1bootP) return _godD1bootP;
  _godD1bootP = (async function () {
    try {
      const d1 = _godD1;
      await d1.batch([
        d1.prepare('CREATE TABLE IF NOT EXISTS usage (uuid TEXT PRIMARY KEY, up INTEGER NOT NULL DEFAULT 0, down INTEGER NOT NULL DEFAULT 0, f INTEGER NOT NULL DEFAULT 0)'),
        d1.prepare('CREATE TABLE IF NOT EXISTS state (k TEXT PRIMARY KEY, v TEXT NOT NULL)')
      ]);
      const kv = _godD1kv;
      const stmts = [];
      try {
        const pu = await kv.get('panel_users');
        const j = pu ? JSON.parse(pu) : null;
        const users = ((j && j.users) || []).map(function (u) { return u && u.uuid; }).filter(Boolean);
        for (const uuid of users) {
          try {
            const s5 = await kv.get('usage_' + uuid);
            if (s5) {
              const o5 = JSON.parse(s5);
              if (o5 && typeof o5 === 'object') stmts.push(d1.prepare('INSERT OR IGNORE INTO usage (uuid, up, down, f) VALUES (?1, ?2, ?3, ?4)').bind(uuid, Math.max(0, Math.floor(Number(o5.up) || 0)), Math.max(0, Math.floor(Number(o5.down) || 0)), Math.floor(Number(o5.f) || 0)));
            }
          } catch (e) {}
        }
      } catch (e) {}
      for (const k of ['god_day', 'panel_stats']) {
        try {
          const s6 = await kv.get(k);
          if (s6) stmts.push(d1.prepare('INSERT OR IGNORE INTO state (k, v) VALUES (?1, ?2)').bind(k, s6));
        } catch (e) {}
      }
      if (stmts.length) {
        await d1.batch(stmts);
        try { _godD1QTick(); _godD1q.rowsWritten += stmts.length; } catch (e) {}
      }
      try {
        const qr = await d1.prepare('SELECT v FROM state WHERE k = ?1').bind('panel_d1stats').first();
        const qo = qr ? JSON.parse(qr.v) : null;
        const qt = new Date().toISOString().slice(0, 10);
        if (qo && typeof qo === 'object') {
          if (qo.d === qt) {
            _godD1q.d = qt;
            _godD1q.rowsRead = qo.rowsRead || 0;
            _godD1q.rowsWritten = qo.rowsWritten || 0;
            _godD1q.hist = Array.isArray(qo.hist) ? qo.hist : [];
          } else {
            _godD1q.hist = Array.isArray(qo.hist) ? qo.hist : [];
            _godD1q.hist.push({ d: qo.d, rowsRead: qo.rowsRead || 0, rowsWritten: qo.rowsWritten || 0 });
            _godD1q.hist = _godD1q.hist.slice(-7);
            _godD1q.d = qt;
            _godD1q.rowsRead = 0;
            _godD1q.rowsWritten = 0;
          }
        } else _godD1q.d = qt;
        /* fix-13b: baseline دلتای خواندن برای انباشت اتمی */
        try { _godD1q._fr = _godD1q.rowsRead; } catch (e) {}
        _godD1q.saved = Date.now();
      } catch (e) {}
      _godD1ready = true;
    } catch (e) {
      _godD1broken = true;
      _godD1brokenAt = Date.now();
    }
  })();
  return _godD1bootP;
}
function _godD1Flush() {
  if (_godD1flushing) return _godD1flushing;
  const job = (async function () {
    try {
      /* fix-13b: flush بعد از boot — جلوگیری از تداخل batch هم‌زمان روی D1 واقعی */
      try { await _godD1Boot(); } catch (e) {}
      _godD1lastFlush = Date.now();
      const keys = Object.keys(_godD1pend);
      if (!keys.length) return;
      const stmts = [];
      const done = [];
      for (const key of keys) {
        const val = _godD1pend[key];
        if (key.indexOf('usage_') === 0) {
          let o = null;
          try { o = JSON.parse(val); } catch (e) {}
          if (!(o && typeof o === 'object')) { done.push(key); continue; }
          const up = Math.max(0, Math.floor(Number(o.up) || 0));
          const down = Math.max(0, Math.floor(Number(o.down) || 0));
          const f = Math.floor(Number(o.f) || 0);
          const base = _godD1flushed[key];
          const du = base ? up - base.up : up;
          const dd = base ? down - base.down : down;
          if (base) {
            /* fix-12b: شمارنده یک‌طرفه است — regresion (مقدار کمتر از پایه) هرگز مشروع نیست (تنها ریست = حذف ردیف) */
            const eu = Math.max(up, base.up), ed = Math.max(down, base.down);
            const adu = eu - base.up, add = ed - base.down;
            if (adu || add) {
              stmts.push(_godD1.prepare('INSERT INTO usage (uuid, up, down, f) VALUES (?1, ?2, ?3, ?4) ON CONFLICT(uuid) DO UPDATE SET up = up + ?5, down = down + ?6, f = ?7').bind(key.slice(6), adu, add, f, adu, add, f));
            }
          } else {
            stmts.push(_godD1.prepare('INSERT INTO usage (uuid, up, down, f) VALUES (?1, ?2, ?3, ?4) ON CONFLICT(uuid) DO UPDATE SET up = ?2, down = ?3, f = ?4').bind(key.slice(6), up, down, f));
          }
          _godD1flushed[key] = { up: up, down: down };
        } else {
          stmts.push(_godD1.prepare('INSERT INTO state (k, v) VALUES (?1, ?2) ON CONFLICT(k) DO UPDATE SET v = ?2').bind(key, val));
        }
        done.push(key);
      }
      try {
        _godD1QTick();
        /* fix-13b: انباشت اتمی در D1 — هر flush فقط دلتای خودش را جمع می‌کند (صحیح در همهٔ آیزولیت‌ها) */
        const dr = Math.max(0, _godD1q.rowsRead - (_godD1q._fr || 0));
        const dw = stmts.length;
        if (dr > 0 || dw > 0 || !_godD1q._fp) {
          _godD1q._fr = _godD1q.rowsRead;
          _godD1q._fp = 1;
          stmts.push(_godD1.prepare("INSERT INTO state (k, v) VALUES ('panel_d1stats', json_object('v',1,'d',?1,'rowsRead',?2,'rowsWritten',?3,'hist','[]')) ON CONFLICT(k) DO UPDATE SET v = CASE WHEN json_extract(state.v,'$.d') = ?1 THEN json_set(state.v,'$.rowsRead',CAST(json_extract(state.v,'$.rowsRead') AS INTEGER) + ?2,'$.rowsWritten',CAST(json_extract(state.v,'$.rowsWritten') AS INTEGER) + ?3) ELSE json_object('v',1,'d',?1,'rowsRead',?2,'rowsWritten',?3,'hist',json_insert(COALESCE(json_extract(state.v,'$.hist'),json_array()),'$[#]',json_object('d',json_extract(state.v,'$.d'),'rowsRead',json_extract(state.v,'$.rowsRead'),'rowsWritten',json_extract(state.v,'$.rowsWritten')))) END").bind(_godD1q.d || new Date().toISOString().slice(0, 10), dr, dw));
        }
        _godD1q.rowsWritten += dw;
      } catch (e) {}
      if (stmts.length) {
        try { await _godD1.batch(stmts); } catch (e) { return; }
      }
      for (const key of done) {
        _godD1cache[key] = _godD1pend[key];
        _godD1cacheAt[key] = Date.now();
        delete _godD1pend[key];
      }
    } catch (e) {}
  })();
  _godD1flushing = job;
  job.then(function () { if (_godD1flushing === job) _godD1flushing = null; }, function () { if (_godD1flushing === job) _godD1flushing = null; });
  return job;
}
function _godKvWrap(kv, d1, cfg) {
  if (!kv) return kv;
  if (kv.__godKvRaw) kv = kv.__godKvRaw;
  const FLUSHMS = (cfg && cfg.flushMs) || 60000;
  const CACHEMS = (cfg && cfg.cacheMs) || 60000;
  const MAXPEND = (cfg && cfg.maxPend) || 40;
  if (d1 && !_godD1broken) {
    try { _godD1q.persistMs = (cfg && cfg.persistMs) || 60000; } catch (e) {}
    if (!_godD1) { _godD1 = d1; _godD1kv = kv; }
    _godD1Boot();
    return new Proxy(kv, {
      get: function (t, p) {
        if (p === '__godKvRaw') return kv;
        if (p === 'get') {
          return function (key, opts) {
            if (_godD1broken || typeof key !== 'string') return t.get(key, opts);
            const isU = key.indexOf('usage_') === 0;
            const isS = key === 'god_day' || key === 'panel_stats';
            if (!isU && !isS) return t.get(key, opts);
            return (async function () {
              try {
                await _godD1Boot();
                if (_godD1broken) return t.get(key, opts);
                let raw = null;
                if (_godD1pend[key] !== undefined) raw = _godD1pend[key];
                else {
                  const now = Date.now();
                  if (_godD1cache[key] !== undefined && now - (_godD1cacheAt[key] || 0) < CACHEMS) raw = _godD1cache[key];
                  else {
                    let v = null;
                    if (isU) {
                      const r = await _godD1.prepare('SELECT up, down, f FROM usage WHERE uuid = ?1').bind(key.slice(6)).first();
                      if (r) v = JSON.stringify({ up: r.up || 0, down: r.down || 0, f: r.f || 0 });
                    } else {
                      const r = await _godD1.prepare('SELECT v FROM state WHERE k = ?1').bind(key).first();
                      if (r) v = r.v;
                    }
                    if (v != null) {
                      _godD1cache[key] = v;
                      _godD1cacheAt[key] = Date.now();
                      if (isU) {
                        try {
                          const o = JSON.parse(v);
                          _godD1flushed[key] = { up: Math.floor(Number(o.up) || 0), down: Math.floor(Number(o.down) || 0) };
                        } catch (e) {}
                      }
                    }
                    raw = v;
                    try { _godD1QTick(); _godD1q.rowsRead++; } catch (e) {}
                  }
                }
                if (raw == null) return null;
                if (opts === 'json') { try { return JSON.parse(raw); } catch (e) { return null; } }
                return raw;
              } catch (e) {
                return t.get(key, opts);
              }
            })();
          };
        }
        if (p === 'put') {
          return function (key, val) {
            if (_godD1broken || typeof key !== 'string') return t.put(key, val);
            const isU = key.indexOf('usage_') === 0;
            const isS = key === 'god_day' || key === 'panel_stats';
            if (!isU && !isS) return t.put(key, val);
            try { _godD1pend[key] = String(val); } catch (e) { return t.put(key, val); }
            const now = Date.now();
            if (Object.keys(_godD1pend).length >= MAXPEND || now - _godD1lastFlush >= FLUSHMS) {
              return _godD1Flush().then(function () { return undefined; });
            }
            return Promise.resolve();
          };
        }
        if (p === 'delete') {
          return function (key) {
            if (_godD1broken || typeof key !== 'string' || key.indexOf('usage_') !== 0) return t.delete(key);
            delete _godD1pend[key];
            delete _godD1cache[key];
            delete _godD1flushed[key];
            return (async function () {
              try {
                await _godD1Boot();
                if (!_godD1broken) {
                  await _godD1.prepare('DELETE FROM usage WHERE uuid = ?1').bind(key.slice(6)).run();
                  try { _godD1QTick(); _godD1q.rowsWritten++; } catch (e) {}
                }
              } catch (e) {}
              return t.delete(key);
            })();
          };
        }
        const v = t[p];
        return typeof v === 'function' ? v.bind(t) : v;
      }
    });
  }
  const HOT = /^(usage_|god_use_|god_day$|panel_stats$)/;
  const TTL = 600000;
  return new Proxy(kv, {
    get: function (t, p) {
      if (p === '__godKvRaw') return kv;
      if (p === 'put') {
        return function (key, val) {
          try {
            if (typeof key === 'string' && HOT.test(key)) {
              const now = Date.now();
              if (now - (_kvHotLast[key] || 0) < TTL) {
                _kvHotPend[key] = val;
                return Promise.resolve();
              }
              _kvHotLast[key] = now;
              delete _kvHotPend[key];
            }
          } catch (e) {}
          return t.put(key, val);
        };
      }
      if (p === 'get') {
        return function (key, opts) {
          try {
            if (typeof key === 'string' && HOT.test(key) && _kvHotPend[key] !== undefined) {
              const v = _kvHotPend[key];
              if (opts === 'json') { try { return Promise.resolve(JSON.parse(v)); } catch (e) { return Promise.resolve(null); } }
              return Promise.resolve(v);
            }
          } catch (e) {}
          return t.get(key, opts);
        };
      }
      const v = t[p];
      return typeof v === 'function' ? v.bind(t) : v;
    }
  });
}
var HELLO_B64 = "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";
/* تست سلامت واقعی ProxyIP: ClientHello استاندارد (SNI speed.cloudflare.com) → اولین بایت 0x16 یعنی relay زنده است */
async function proxyProbe(pxip) {
  const t0 = Date.now();
  let sock = null;
  let tm = null;
  try {
    sock = await Wa({
      hostname: pxip,
      port: 443
    });
    const w = sock.writable.getWriter();
    const rd = sock.readable.getReader();
    const hb = atob(HELLO_B64);
    const u8 = new Uint8Array(hb.length);
    for (let i = 0; i < hb.length; i++) u8[i] = hb.charCodeAt(i);
    await w.write(u8);
    const res = await Promise.race([
      rd.read().catch(function () { return null; }),
      new Promise(function (rs) {
        tm = setTimeout(function () { rs(null); }, 5000);
      })
    ]);
    try { w.close(); } catch (e) {}
    try { rd.cancel(); } catch (e) {}
    const okv = !!(res && res.value && res.value.length && res.value[0] === 22);
    return { ok: okv, ms: Date.now() - t0 };
  } catch (e) {
    return { ok: false, ms: Date.now() - t0 };
  } finally {
    if (tm) clearTimeout(tm);
    if (sock) {
      try { sock.close(); } catch (e) {}
    }
  }
}
async function nodesPush(env, psetOv) {
  const d = await godNodes(env);
  const res = {};
  if (!d.nodes.length) return res;
  const users = (await kvGet(env, 'panel_users', {
    users: []
  })).users || [];
  const pset = psetOv || (await kvGet(env, 'panel_settings', {}));
  await Promise.all(d.nodes.map(async function (n) {
    const list = users.filter(function (u) {
      return d.assign[u.uuid] === n.id;
    });
    const usage = {};
    await Promise.all(list.map(async function (u) {
      const x = await kvGet(env, _k(59) + u.uuid, null);
      if (x) usage[u.uuid] = x;
    }));
    const r = await nodeCall(n, '/_my/api/node/sync', _k(53), {
      users: list,
      usage: usage,
      proxyips: (pset && pset[_k(39)]) || []
    });
    res[n.id] = r.ok ? {
      ok: true,
      count: list.length
    } : {
      ok: false,
      error: nodeErr(r)
    };
  }));
  return res;
}
// همگام‌سازی کامل مصرف و آمار روزانه از همه نودها
async function nodesPull(env) {
  const d = await godNodes(env);
  const res = {};
  if (!d.nodes.length) return res;
  const saved = await kvGet(env, 'god_node_stats', {});
  const usageAll = {};
  await Promise.all(d.nodes.map(async function (n) {
    const r = await nodeCall(n, '/_my/api/node/stats', 'GET');
    if (r.ok && r.j && r.j.usage && r.j.ok !== false) {
      Object.assign(usageAll, r.j.usage);
      saved[n.id] = {
        at: Date.now(),
        requests: r.j.requests || 0,
        history: r.j.history || [],
        bytes: r.j.bytes || {},
        live: r.j.live || {},
        kvstats: r.j.kvstats || null,
        d1stats: r.j.d1stats || null
      };
      res[n.id] = {
        ok: true
      };
    } else res[n.id] = {
      ok: false,
      error: nodeErr(r)
    };
  }));
  const users = (await kvGet(env, 'panel_users', {
    users: []
  })).users || [];
  await Promise.all(users.map(async function (u) {
    if (!d.assign[u.uuid] || !usageAll[u.uuid]) return;
    const cur = await kvGet(env, _k(59) + u.uuid, null);
    if (JSON.stringify(cur) !== JSON.stringify(usageAll[u.uuid])) await kvSet(env, _k(59) + u.uuid, usageAll[u.uuid]);
  }));
  await kvSet(env, 'god_node_stats', saved);
  return res;
}
// دریافت زنده و سریع وضعیت متصلین و مصرف از نودها (با کش کوتاه ۳ ثانیه‌ای برای سرعت پنل)
let _nodesLiveMem = {
  at: 0,
  data: null,
  inflight: null,
  kvAt: 0
};
async function nodesPullLive(env, ctx) {
  const d = await godNodes(env);
  if (!d.nodes.length) return {};
  const now = Date.now();
  if (_nodesLiveMem.data && now - _nodesLiveMem.at < 3000) return _nodesLiveMem.data;
  if (_nodesLiveMem.inflight) return _nodesLiveMem.inflight;
  _nodesLiveMem.inflight = async function () {
    const out = Object.assign({}, _nodesLiveMem.data || (await kvGet(env, 'god_node_stats', {})));
    const usageAll = {};
    await Promise.all(d.nodes.map(async function (n) {
      const r = await nodeCall(n, '/_my/api/node/stats', 'GET', null, 3500);
      if (r.ok && r.j && r.j.ok !== false) {
        if (r.j.usage) Object.assign(usageAll, r.j.usage);
        out[n.id] = {
          at: Date.now(),
          requests: r.j.requests != null ? r.j.requests : out[n.id] && out[n.id].requests || 0,
          history: r.j.history || out[n.id] && out[n.id].history || [],
          bytes: r.j.bytes || out[n.id] && out[n.id].bytes || {},
          live: r.j.live || {},
          /* fix-13d: وضعیت KV/D1 هم در مسیر خودکار ذخیره شود — وگرنه بلوک نودها «قطع» می‌زند */
          kvstats: r.j.kvstats !== undefined ? r.j.kvstats : out[n.id] && out[n.id].kvstats || null,
          d1stats: r.j.d1stats !== undefined ? r.j.d1stats : out[n.id] && out[n.id].d1stats || null
        };
      }
    }));
    _nodesLiveMem.data = out;
    _nodesLiveMem.at = Date.now();
    _nodesLiveMem.inflight = null;
    if (ctx && ctx.waitUntil && Date.now() - _nodesLiveMem.kvAt > 45000) {
      _nodesLiveMem.kvAt = Date.now();
      ctx.waitUntil(async function () {
        try {
          const users = (await kvGet(env, 'panel_users', {
            users: []
          })).users || [];
          await Promise.all(users.map(async function (u) {
            if (u.holdMs > 0 && usageAll[u.uuid] && (usageAll[u.uuid].up || 0) + (usageAll[u.uuid].down || 0) > (u.holdBase || 0)) {
              try { await holdActivate(env, u.uuid); } catch (e) {}
            }
            if (!d.assign[u.uuid] || !usageAll[u.uuid]) return;
            const cur = await kvGet(env, _k(59) + u.uuid, null);
            if (!cur || cur.up !== usageAll[u.uuid].up || cur.down !== usageAll[u.uuid].down) {
              await kvSet(env, _k(59) + u.uuid, usageAll[u.uuid]);
            }
          }));
          await kvSet(env, 'god_node_stats', out);
        } catch (e) {}
      }());
    }
    return out;
  }();
  try {
    return await _nodesLiveMem.inflight;
  } catch (e) {
    _nodesLiveMem.inflight = null;
    return _nodesLiveMem.data || {};
  }
}
// دریافت زنده مصرف و اتصال یک کاربر هنگام باز شدن لینک اشتراک
const _userLive = {};
async function nodePullUser(env, node, usr) {
  const now = Date.now(),
    c = _userLive[usr.uuid];
  if (c && now - c.at < 3000) return c.rec;
  const r = await nodeCall(node, '/_my/api/node/stats?uuid=' + encodeURIComponent(usr.uuid), 'GET', null, 3500);
  const rec = r.ok && r.j && r.j.live && r.j.live[usr.uuid];
  if (!rec) return c ? c.rec : null;
  if (usr && usr.holdMs > 0 && (rec.conns > 0 || rec.tunnels > 0)) {
    try { await holdActivate(env, usr.uuid); } catch (e) {}
  }
  _userLive[usr.uuid] = {
    at: now,
    rec: rec
  };
  const x = r.j.usage && r.j.usage[usr.uuid];
  if (x) {
    const cur = await kvGet(env, _k(59) + usr.uuid, null);
    if (JSON.stringify(cur) !== JSON.stringify(x)) await kvSet(env, _k(59) + usr.uuid, x);
  }
  return rec;
}
let _coreFetch = null,
  _coreCk = '',
  _coreCkAt = 0,
  _selfReq = 0,
  _selfDay = '';
async function nodeCoreGet(env, ctx, path) {
  try {
    const st = await kvGet(env, 'panel_settings', null);
    if (!st || !st.panelPass || !_coreFetch) return null;
    const base = 'https://node.internal';
    const day = new Date().toISOString().slice(0, 10);
    if (_selfDay !== day) {
      _selfDay = day;
      _selfReq = 0;
    }
    for (let k = 0; k < 2; k++) {
      if (!_coreCk || Date.now() - _coreCkAt > 600000 || k) {
        _selfReq++;
        const lr = await _coreFetch(new Request(base + '/api/login', {
          method: _k(53),
          headers: {
            [_k(54)]: _k(99)
          },
          body: JSON.stringify({
            pass: st.panelPass
          })
        }), env, ctx);
        _coreCk = (lr.headers.get('set-cookie') || '').split(';')[0];
        _coreCkAt = Date.now();
        if (!_coreCk) return null;
      }
      _selfReq++;
      const r = await _coreFetch(new Request(base + path, {
        headers: {
          cookie: _coreCk
        }
      }), env, ctx);
      if (r.status === 401 || r.status === 403) {
        _coreCk = '';
        continue;
      }
      return r.ok ? await r.json() : null;
    }
  } catch (e) {}
  return null;
}
// شمارشگر دقیق ترافیک و اتصالات WebSocket روی نود از طریق Durable Object
let _als = null,
  _meterReady = false;
async function meterInit() {
  if (_meterReady) return;
  _meterReady = true;
  try {
    const m = await import('node:async_hooks');
    _als = new m.AsyncLocalStorage();
  } catch (e) {
    _als = null;
  }
  const Orig = globalThis.WebSocketPair;
  if (typeof Orig !== 'function') return;
  globalThis.WebSocketPair = function () {
    const pair = new Orig();
    try {
      meterAttach(pair[1], _als && _als.getStore ? _als.getStore() : null);
    } catch (e) {}
    return pair;
  };
}
function meterRun(store, fn) {
  return _als ? _als.run(store, fn) : fn();
}
function meterStore(req, env, ctx) {
  let uuid = '',
    early = 0;
  try {
    const h = req.headers.get('sec-websocket-protocol');
    if (h) {
      let b = h.split(_k(133))[0].trim().replace(/-/g, '+').replace(/_/g, _k(140));
      while (b.length % 4) b += '=';
      const bin = atob(b);
      early = bin.length;
      if (bin.length >= 17 && bin.charCodeAt(0) === 0) {
        let x = '';
        for (let i = 1; i <= 16; i++) x += bin.charCodeAt(i).toString(16).padStart(2, _k(21));
        uuid = x.slice(0, 8) + _k(48) + x.slice(8, 12) + _k(48) + x.slice(12, 16) + _k(48) + x.slice(16, 20) + _k(48) + x.slice(20);
      }
    }
  } catch (e) {}
  const rawIp = (req.headers.get(_k(166)) || req.headers.get(_k(167)) || '').slice(0, 45);
  return {
    uuid: uuid,
    early: early,
    ip: oe(rawIp),
    asn: String(req && req.cf && req.cf.asn || ''),
    env: env,
    ctx: ctx
  };
}
function meterSize(d) {
  return d == null ? 0 : d.byteLength != null ? d.byteLength : d.size != null ? d.size : d.length || 0;
}
function meterAttach(server, st) {
  if (!st || !st.env) return;
  const m = {
    uuid: st.uuid || '',
    ip: st.ip || '',
    asn: st.asn || '',
    up: st.early || 0,
    down: 0,
    fu: 0,
    fd: 0,
    id: Math.random().toString(36).slice(2, 10),
    first: true,
    announced: false,
    env: st.env,
    ctx: st.ctx,
    tm: 0
  };
  if (m.uuid) {
    m.announced = true;
    meterFlush(m, false, true);
  }
  const aEL = server.addEventListener.bind(server);
  server.addEventListener = function (t, f, o) {
    if (t === _k(29) && typeof f === 'function') return aEL(t, function (ev) {
      try {
        const d = ev && ev.data;
        m.up += meterSize(d);
        if (m.first) {
          m.first = false;
          if (!m.uuid && d && d.byteLength >= 17) {
            const u8 = d instanceof ArrayBuffer ? new Uint8Array(d) : new Uint8Array(d.buffer, d.byteOffset, d.byteLength);
            if (u8[0] === 0) {
              let x = '';
              for (let i = 1; i <= 16; i++) x += u8[i].toString(16).padStart(2, _k(21));
              m.uuid = x.slice(0, 8) + _k(48) + x.slice(8, 12) + _k(48) + x.slice(12, 16) + _k(48) + x.slice(16, 20) + _k(48) + x.slice(20);
            }
          }
          if (m.uuid && !m.announced) {
            m.announced = true;
            meterFlush(m, false, true);
          }
        }
      } catch (e) {}
      if (m.up + m.down - m.fu - m.fd > 2097152) meterFlush(m, false);
      return f.apply(this, arguments);
    }, o);
    return aEL(t, f, o);
  };
  const snd = server.send.bind(server);
  server.send = function (d) {
    try {
      m.down += meterSize(d);
      if (m.up + m.down - m.fu - m.fd > 2097152) meterFlush(m, false);
    } catch (e) {}
    return snd(d);
  };
  const fin = function () {
    if (m.tm) {
      clearInterval(m.tm);
      m.tm = 0;
    }
    meterFlush(m, true);
  };
  aEL(_k(31), fin);
  aEL(_k(32), fin);
  m.tm = setInterval(function () {
    meterFlush(m, false, true);
  }, 25000);
}
function meterFlush(m, end, touch) {
  const du = m.up - m.fu,
    dd = m.down - m.fd;
  if (!m.uuid || !du && !dd && !end && !touch) return;
  m.fu = m.up;
  m.fd = m.down;
  const p = meterPost(m, du, dd, end).catch(function () {});
  if (m.ctx && m.ctx.waitUntil) m.ctx.waitUntil(p);
}
const _meterSeen = {};
let _known = {
  at: 0,
  set: null
};
async function meterKnown(env, uuid) {
  if (!_known.set || Date.now() - _known.at > 60000) {
    const us = (await kvGet(env, 'panel_users', {
      users: []
    })).users || [];
    _known = {
      at: Date.now(),
      set: new Set(us.map(function (u) {
        return u.uuid;
      }))
    };
  }
  return _known.set.has(uuid);
}
async function meterPost(m, du, dd, end) {
  const env = m.env;
  if (!(await meterKnown(env, m.uuid))) return;
  let pu = 0,
    pd = 0;
  if (!_meterSeen[m.uuid]) {
    _meterSeen[m.uuid] = 1;
    const x = await kvGet(env, _k(59) + m.uuid, null);
    if (x) {
      pu = x.up || 0;
      pd = x.down || 0;
    }
  }
  try {
    const stub = env.LiveCounter.get(env.LiveCounter.idFromName('god-meter'));
    const r = await stub.fetch('https://do/use/add?uuid=' + m.uuid + '&up=' + du + '&down=' + dd + '&c=' + m.id + _k(111) + encodeURIComponent(m.ip || '') + _k(112) + encodeURIComponent(m.asn || '') + '&end=' + (end ? 1 : 0) + '&pu=' + pu + '&pd=' + pd);
    if (r.ok) return;
  } catch (e) {}
  const k = 'god_use_' + m.uuid,
    c = (await kvGet(env, k, null)) || {
      up: 0,
      down: 0,
      pu: pu,
      pd: pd
    };
  c.up += du;
  c.down += dd;
  await kvSet(env, k, c);
}
async function meterAll(env) {
  const out = {};
  try {
    const stub = env.LiveCounter.get(env.LiveCounter.idFromName('god-meter'));
    const r = await stub.fetch('https://do/use/all');
    const j = await r.json();
    if (j && j.ok) Object.assign(out, j.use);
  } catch (e) {}
  const us = (await kvGet(env, 'panel_users', {
    users: []
  })).users || [];
  await Promise.all(us.map(async function (u) {
    if (out[u.uuid]) return;
    const c = await kvGet(env, 'god_use_' + u.uuid, null);
    if (c) out[u.uuid] = {
      up: c.up + (c.pu || 0),
      down: c.down + (c.pd || 0),
      act: 0
    };
  }));
  return out;
}
// ترکیب آمار زنده هسته و شمارشگر نود به تفکیک هر کاربر
async function nodeLiveUsers(env, ctx) {
  const lu = await nodeCoreGet(env, ctx, '/api/users');
  const live = {},
    usage = {};
  const mt = await meterAll(env);
  if (lu && Array.isArray(lu.users)) lu.users.forEach(function (u) {
    live[u.uuid] = {
      up: u.up || 0,
      down: u.down || 0,
      conns: u.conns || 0,
      tunnels: u.tunnels || 0,
      maxConn: u.maxConn || 0
    };
  });
  const pu = (await kvGet(env, 'panel_users', {
    users: []
  })).users || [];
  await Promise.all(pu.map(async function (u) {
    let L = live[u.uuid];
    if (!L) {
      const x = await kvGet(env, _k(59) + u.uuid, null);
      L = live[u.uuid] = {
        up: x ? x.up || 0 : 0,
        down: x ? x.down || 0 : 0,
        conns: 0,
        tunnels: 0,
        maxConn: 0
      };
    }
    const M = mt[u.uuid];
    if (M) {
      L.up = Math.max(L.up, M.up);
      L.down = Math.max(L.down, M.down);
      L.tunnels = Math.max(L.tunnels, M.act);
      if (M.people != null) L.conns = Math.max(L.conns, M.people);
    }
    if (L.tunnels === 0) L.conns = 0;else L.conns = Math.max(L.conns, 1);
    usage[u.uuid] = {
      up: L.up,
      down: L.down,
      f: Date.now()
    };
  }));
  return {
    ok: !!lu || Object.keys(mt).length > 0,
    live: live,
    usage: usage
  };
}
// محاسبه مصرف روزانه هر نود (بازنشانی در ساعت ۰۰:۰۰ UTC)
async function nodeDayBytes(env, live) {
  const today = new Date().toISOString().slice(0, 10);
  const cur = {};
  let total = 0;
  Object.keys(live).forEach(function (k) {
    cur[k] = (live[k].up || 0) + (live[k].down || 0);
    total += cur[k];
  });
  let g = await kvGet(env, 'god_day', null),
    dirty = false;
  if (g && (typeof g.base !== _k(104) || !g.base)) g = null;
  if (!g) {
    g = {
      d: today,
      base: Object.assign({}, cur),
      hist: []
    };
    dirty = true;
  } else if (g.d !== today) {
    let t = 0;
    Object.keys(cur).forEach(function (k) {
      t += Math.max(0, cur[k] - (g.base[k] != null ? g.base[k] : cur[k]));
    });
    g.hist.push({
      d: g.d,
      bytes: t
    });
    g.hist = g.hist.slice(-14);
    g.d = today;
    g.base = Object.assign({}, cur);
    dirty = true;
  }
  let t = 0;
  const per = {};
  Object.keys(cur).forEach(function (k) {
    if (g.base[k] == null) {
      g.base[k] = cur[k];
      dirty = true;
    }
    if (cur[k] < g.base[k]) {
      g.base[k] = cur[k];
      dirty = true;
    }
    per[k] = cur[k] - g.base[k];
    t += per[k];
  });
  if (dirty) await kvSet(env, 'god_day', g);
  return {
    today: t,
    hist: g.hist,
    total: total,
    perUser: per
  };
}
// API محافظت‌شده سمت نود (احراز هویت با NODE_SECRET)
async function handleNodeApi(req, env, url, ctx) {
  try {
    return await handleNodeApi2(req, env, url, ctx);
  } catch (e) {
    return jout({
      ok: false,
      error: 'خطای نود: ' + String(e && e.message || e)
    }, 500);
  }
}
async function handleNodeApi2(req, env, url, ctx) {
  const auth = req.headers.get('authorization') || '';
  if (!secEq(auth, _k(75) + env.NODE_SECRET)) return jout({
    ok: false,
    error: 'unauthorized'
  }, 401);
  const p = url.pathname;
  if (p === '/_my/api/node/ping') return jout({
    ok: true,
    node: true
  });
  if (p === '/_my/api/node/sync' && req.method === _k(53)) {
    const body = await readBody(req);
    const incoming = Array.isArray(body.users) ? body.users : [];
    const inUsage = body.usage && typeof body.usage === _k(104) ? body.usage : {};
    const cur = await kvGet(env, 'panel_users', {
      users: []
    });
    const out = incoming.filter(function (u) {
      return u && typeof u.uuid === _k(30) && u.uuid;
    });
    let g = await kvGet(env, 'god_day', null);
    let gd = false;
    if (g && (typeof g.base !== _k(104) || !g.base)) g = null;
    await Promise.all(out.map(async function (u) {
      const x = inUsage[u.uuid];
      const have = await kvGet(env, _k(59) + u.uuid, null);
      /* fix-13b: نگهداری یک‌طرفه — مقدار بزرگ‌تر (حقیقت پنل/DO) جایگزین می‌شود؛ کوچک‌تر هرگز */
      if (x && (!have || (x.up || 0) > (have.up || 0) || (x.down || 0) > (have.down || 0))) await kvSet(env, _k(59) + u.uuid, x);
      if (g && g.base[u.uuid] == null) {
        g.base[u.uuid] = x ? (x.up || 0) + (x.down || 0) : 0;
        gd = true;
      }
    }));
    if (gd) await kvSet(env, 'god_day', g);
    await kvSet(env, 'panel_users', Object.assign({}, cur, {
      users: out
    }));
    return jout({
      ok: true,
      count: out.length
    });
  }
  if (p === '/_my/api/node/stats') {
    const q = url.searchParams.get('uuid');
    const L = await nodeLiveUsers(env, ctx);
    if (q) {
      const cur = await kvGet(env, 'panel_users', {
        users: []
      });
      if (!(cur.users || []).some(function (u) {
        return u.uuid === q;
      })) return jout({
        ok: true,
        live: {},
        usage: {}
      });
      const o = {
        ok: true,
        live: {},
        usage: {}
      };
      if (L.live[q]) {
        o.live[q] = L.live[q];
        o.usage[q] = L.usage[q];
      } else {
        const x = await kvGet(env, _k(59) + q, null);
        if (x) {
          o.usage[q] = x;
          o.live[q] = {
            up: x.up || 0,
            down: x.down || 0,
            conns: 0,
            tunnels: 0,
            maxConn: 0
          };
        }
      }
      return jout(o);
    }
    const st = await nodeCoreGet(env, ctx, '/api/stats');
    const used = st && st.requests ? st.requests.used || 0 : 0;
    const hist = (st && st.history || []).map(function (h) {
      return {
        d: h.d,
        req: h.req
      };
    });
    const _kvs = await kvGet(env, 'panel_stats', null);
    let _d1s = null;
    try {
      if (env.D1) {
        const r1 = await env.D1.prepare('SELECT COUNT(*) AS n, COALESCE(SUM(up),0) AS tu, COALESCE(SUM(down),0) AS td FROM usage').first();
        const r2 = await env.D1.prepare('SELECT COUNT(*) AS n FROM state').first();
        _d1s = { usageRows: (r1 && r1.n) || 0, totalUp: (r1 && r1.tu) || 0, totalDown: (r1 && r1.td) || 0, stateRows: (r2 && r2.n) || 0 };
      }
    } catch (e) {}
    return jout({
      ok: L.ok,
      usage: L.usage,
      live: L.live,
      requests: used,
      history: hist,
      bytes: await nodeDayBytes(env, L.live),
      kvstats: _kvs || null,
      d1stats: _d1s
    });
  }
  return jout({
    ok: false,
    error: _k(221)
  }, 404);
}
// مسیریاب اصلی امکانات و ابزارهای GOD (/_my/*)
/* ================= GOD WARP Scanner — تست دقیق اندپوینت‌های وارپ با نت خود کاربر =================
   ورکر بستهٔ handshake واقعی وایرگارد (با کلید اکانت وارپ) را می‌سازد و داخل یک اسکریپت کوچک
   پایتون/پاورشل می‌گذارد؛ اسکریپت روی گوشی/کامپیوتر کاربر فقط UDP می‌فرستد و پاسخ ۹۲ بایتی را می‌سنجد
   و نتیجه را با توکن امضاشده به پنل برمی‌گرداند. بدون Durable Object؛ فقط ۱ نوشتن KV برای هر گزارش. */
var WS_RANGES = "162.159.192,162.159.193,162.159.195,162.159.204,188.114.96,188.114.97,188.114.98,188.114.99";
var WS_PORTS = "500,854,859,864,878,880,890,891,894,903,908,928,934,939,942,943,945,946,955,968,987,988,1002,1010,1014,1018,1070,1074,1180,1387,1701,1843,2371,2408,2506,3138,3476,3581,3854,4177,4198,4233,4500,5279,5956,7103,7152,7156,7281,7559,8319,8742,8854,8886";
var WS_KV = "warp_scan_reports";
var WS_PY = "#!/usr/bin/env python3\n# GOD WARP Scanner - real WireGuard / AmneziaWG handshake test, on YOUR network.\nimport socket, select, time, os, sys, json, random, base64\ntry:\n    import urllib.request as U\nexcept Exception:\n    U = None\n\nPK = [base64.b64decode(x) for x in \"__PKTS__\".split(\",\")]\nREP = \"__REP__\"\nRANGES = \"__RANGES__\".split(\",\")\nPORTS = [int(x) for x in \"__PORTS__\".split(\",\")]\nif os.environ.get(\"WS_RANGES\"):\n    RANGES = os.environ[\"WS_RANGES\"].split(\",\")\nif os.environ.get(\"WS_PORTS\"):\n    PORTS = [int(x) for x in os.environ[\"WS_PORTS\"].split(\",\")]\nif os.environ.get(\"WS_PK\"):\n    PK = [base64.b64decode(x) for x in open(os.environ[\"WS_PK\"]).read().strip().split(\",\")]\nCONC = int(os.environ.get(\"WS_C\", \"48\"))\nTMO = float(os.environ.get(\"WS_T\", \"1.5\"))\nNIP = 2\nAUTO = os.environ.get(\"WS_AUTO\") == \"1\"\n_pi = [0]\n\n\ndef ask(msg):\n    if AUTO:\n        return \"\"\n    try:\n        return input(msg)\n    except EOFError:\n        return \"\"\n\n\ndef pkt():\n    p = PK[_pi[0] % len(PK)]\n    _pi[0] += 1\n    return p\n\n\ndef run(probes, label):\n    res = [-1.0] * len(probes)\n    infl = {}\n    i = done = ok = 0\n    last = 0.0\n    n = len(probes)\n    while i < n or infl:\n        while len(infl) < CONC and i < n:\n            ip, port, awg = probes[i]\n            s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)\n            s.setblocking(False)\n            try:\n                s.connect((ip, port))\n                if awg:\n                    for _ in range(5):\n                        s.send(os.urandom(random.randint(50, 100)))\n                s.send(pkt())\n                infl[s] = (i, time.perf_counter())\n            except OSError:\n                s.close()\n                done += 1\n            i += 1\n        if not infl:\n            continue\n        r = select.select(list(infl), [], [], 0.03)[0]\n        now = time.perf_counter()\n        for s in r:\n            idx, t0 = infl[s]\n            try:\n                d = s.recv(512)\n            except OSError:\n                d = b\"\"\n            if len(d) == 92 and d[0] == 2:\n                res[idx] = (now - t0) * 1000.0\n                ok += 1\n            elif d:\n                continue\n            del infl[s]\n            s.close()\n            done += 1\n        for s in [k for k, v in infl.items() if now - v[1] > TMO]:\n            del infl[s]\n            s.close()\n            done += 1\n        if now - last > 0.3:\n            sys.stdout.write(\"\\r  %s  %d/%d  ok:%d   \" % (label, done, n, ok))\n            sys.stdout.flush()\n            last = now\n    sys.stdout.write(\"\\r  %s  %d/%d  ok:%d   \\n\" % (label, done, n, ok))\n    return res\n\n\ndef rk(ip):\n    return ip if ip.count(\".\") == 3 and ip in RANGES else ip.rsplit(\".\", 1)[0]\n\n\ndef main():\n    print(\"\")\n    print(\"  GOD WARP Scanner  -  real WireGuard / AmneziaWG handshake test\")\n    print(\"  ranges:%d  ports:%d  modes: wg + awg\" % (len(RANGES), len(PORTS)))\n    print(\"\")\n    print(\"  >>> Turn your VPN / proxy OFF now (the test must use your real network).\")\n    ask(\"  >>> Then press Enter to start... \")\n    t_start = time.time()\n    rips = {}\n    p1 = []\n    for r in RANGES:\n        if r.count(\".\") == 3:\n            rips[r] = [r]\n        else:\n            rips[r] = [\"%s.%d\" % (r, h) for h in random.sample(range(1, 255), NIP)]\n        for ip in rips[r]:\n            for pt in PORTS:\n                p1.append((ip, pt, False))\n                p1.append((ip, pt, True))\n    random.shuffle(p1)\n    r1 = run(p1, \"phase 1/2\")\n    ports = {}\n    ranges = {}\n    best = {}\n    for (ip, pt, awg), v in zip(p1, r1):\n        k = str(pt)\n        g = rk(ip)\n        ports.setdefault(k, [0, 0])\n        ranges.setdefault(g, [0, 0])\n        if v >= 0:\n            ports[k][1 if awg else 0] += 1\n            ranges[g][1 if awg else 0] += 1\n            c = (g, pt, awg)\n            if c not in best or v < best[c]:\n                best[c] = v\n    combos = sorted(best, key=lambda c: best[c])[:60]\n    p2 = []\n    for (g, pt, awg) in combos:\n        ips = list(rips[g])\n        if g.count(\".\") == 2:\n            while len(ips) < NIP + 2:\n                ip = \"%s.%d\" % (g, random.randint(1, 254))\n                if ip not in ips:\n                    ips.append(ip)\n        for ip in ips:\n            p2.append((ip, pt, awg))\n    agg = {}\n    tries = 3\n    for t in range(tries if p2 else 0):\n        if t:\n            time.sleep(0.35)\n        random.shuffle(p2)\n        r2 = run(p2, \"phase 2/2 (%d/%d)\" % (t + 1, tries))\n        for p, v in zip(p2, r2):\n            a = agg.setdefault(p, [0, 0, 0.0])\n            a[0] += 1\n            if v >= 0:\n                a[1] += 1\n                a[2] += v\n    results = []\n    for (ip, pt, awg), a in agg.items():\n        if a[1]:\n            results.append({\"ep\": \"%s:%d\" % (ip, pt), \"mode\": \"awg\" if awg else \"wg\",\n                            \"rtt\": int(a[2] / a[1] + 0.5), \"loss\": (a[0] - a[1]) * 100 // a[0]})\n    results.sort(key=lambda x: (x[\"loss\"], x[\"rtt\"]))\n    results = results[:40]\n    rep = {\"v\": 1, \"ver\": \"py1\", \"isp\": os.environ.get(\"WS_ISP\", \"\"), \"os\": sys.platform,\n           \"secs\": int(time.time() - t_start), \"probes\": len(p1) + len(p2) * tries,\n           \"results\": results, \"ports\": ports, \"ranges\": ranges}\n    print(\"\")\n    if not results:\n        print(\"  No working endpoint found on this network.\")\n        print(\"  (Is the VPN really off?  Maybe UDP is fully blocked here.)\")\n    else:\n        print(\"  BEST ENDPOINTS\")\n        print(\"  endpoint                mode   ping    loss\")\n        for x in results[:15]:\n            print(\"  %-22s  %s  %4dms  %3d%%\" % (x[\"ep\"], \"AWG\" if x[\"mode\"] == \"awg\" else \"WG \", x[\"rtt\"], x[\"loss\"]))\n    print(\"\\n  done in %ds - %d probes\\n\" % (rep[\"secs\"], rep[\"probes\"]))\n    try:\n        open(\"god-warpscan.json\", \"w\").write(json.dumps(rep))\n    except Exception:\n        pass\n    data = json.dumps(rep).encode()\n    for _ in range(6):\n        try:\n            req = U.Request(REP, data=data, headers={\"Content-Type\": \"application/json\", \"User-Agent\": \"god-warpscan\"})\n            U.urlopen(req, timeout=20).read()\n            print(\"  Results sent to the panel. Open the panel and press refresh.\\n\")\n            return\n        except Exception as e:\n            print(\"  Could not reach the panel (%s).\" % str(e)[:60])\n        if AUTO:\n            break\n        if ask(\"  Turn your VPN ON and press Enter to retry (q = quit): \").strip().lower() == \"q\":\n            break\n    code = base64.b64encode(json.dumps({\"v\": 1, \"results\": results[:20], \"isp\": rep[\"isp\"]}, separators=(\",\", \":\")).encode()).decode()\n    print(\"\\n  Paste this code into the panel (WARP > accurate test > paste code):\\n\")\n    print(\"GWS1:\" + code + \"\\n\")\n\n\nif __name__ == \"__main__\":\n    try:\n        main()\n    except KeyboardInterrupt:\n        print(\"\\n  stopped.\")\n";
var WS_PS = "# GOD WARP Scanner - real WireGuard / AmneziaWG handshake test, on YOUR network (Windows PowerShell 5.1+)\n$ErrorActionPreference = 'SilentlyContinue'\ntry { [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12 } catch {}\n$PKTS = New-Object 'System.Collections.Generic.List[byte[]]'\n$pkSrc = '__PKTS__'\nif ($env:WS_PK) { $pkSrc = (Get-Content -Raw $env:WS_PK).Trim() }\nforeach ($x in $pkSrc.Split(',')) { $PKTS.Add([Convert]::FromBase64String($x)) }\n$REP = '__REP__'\n$RANGES = '__RANGES__'.Split(',')\n$PORTS = '__PORTS__'.Split(',') | ForEach-Object { [int]$_ }\nif ($env:WS_RANGES) { $RANGES = $env:WS_RANGES.Split(',') }\nif ($env:WS_PORTS) { $PORTS = $env:WS_PORTS.Split(',') | ForEach-Object { [int]$_ } }\n$CONC = 48; $TMO = 1500.0; $NIP = 2\n$AUTO = ($env:WS_AUTO -eq '1')\n$rng = New-Object System.Random\n$sw = [Diagnostics.Stopwatch]::StartNew()\n$script:pi = 0\n\nfunction Invoke-Probes($list, $label) {\n  $n = $list.Count\n  $res = New-Object 'double[]' $n\n  for ($k = 0; $k -lt $n; $k++) { $res[$k] = -1 }\n  $infl = @{}\n  $i = 0; $done = 0; $ok = 0; $last = 0.0\n  $buf = New-Object byte[] 512\n  while ($i -lt $n -or $infl.Count -gt 0) {\n    while ($infl.Count -lt $CONC -and $i -lt $n) {\n      $p = $list[$i]\n      $s = New-Object Net.Sockets.Socket([Net.Sockets.AddressFamily]::InterNetwork, [Net.Sockets.SocketType]::Dgram, [Net.Sockets.ProtocolType]::Udp)\n      try {\n        $s.Connect([Net.IPAddress]::Parse($p[0]), [int]$p[1])\n        if ($p[2]) {\n          for ($j = 0; $j -lt 5; $j++) { $jb = New-Object byte[] ($rng.Next(50, 101)); $rng.NextBytes($jb); [void]$s.Send($jb) }\n        }\n        $pkt = $PKTS[$script:pi % $PKTS.Count]; $script:pi++\n        [void]$s.Send($pkt)\n        $infl[$s] = @($i, $sw.Elapsed.TotalMilliseconds)\n      } catch { $s.Close(); $done++ }\n      $i++\n    }\n    if ($infl.Count -eq 0) { continue }\n    $rd = New-Object System.Collections.ArrayList\n    foreach ($k in $infl.Keys) { [void]$rd.Add($k) }\n    try { [Net.Sockets.Socket]::Select($rd, $null, $null, 30000) } catch {}\n    $now = $sw.Elapsed.TotalMilliseconds\n    foreach ($s in $rd) {\n      $e = $infl[$s]; $len = 0\n      try { $len = $s.Receive($buf) } catch { $len = -1 }\n      if ($len -eq 92 -and $buf[0] -eq 2) { $res[$e[0]] = $now - $e[1]; $ok++ }\n      elseif ($len -gt 0) { continue }\n      $infl.Remove($s); $s.Close(); $done++\n    }\n    $old = New-Object System.Collections.ArrayList\n    foreach ($k in $infl.Keys) { if ($now - $infl[$k][1] -gt $TMO) { [void]$old.Add($k) } }\n    foreach ($s in $old) { $infl.Remove($s); $s.Close(); $done++ }\n    if ($now - $last -gt 300) { Write-Host -NoNewline (\"`r  {0}  {1}/{2}  ok:{3}   \" -f $label, $done, $n, $ok); $last = $now }\n  }\n  Write-Host (\"`r  {0}  {1}/{2}  ok:{3}   \" -f $label, $done, $n, $ok)\n  return , $res\n}\n\nfunction Get-RangeKey($ip) {\n  if ($RANGES -contains $ip) { return $ip }\n  return $ip.Substring(0, $ip.LastIndexOf('.'))\n}\n\nfunction Shuffle($a) {\n  for ($k = $a.Count - 1; $k -gt 0; $k--) { $j = $rng.Next($k + 1); $t = $a[$k]; $a[$k] = $a[$j]; $a[$j] = $t }\n}\n\nWrite-Host ''\nWrite-Host '  GOD WARP Scanner  -  real WireGuard / AmneziaWG handshake test'\nWrite-Host ('  ranges:{0}  ports:{1}  modes: wg + awg' -f $RANGES.Count, $PORTS.Count)\nWrite-Host ''\nWrite-Host '  >>> Turn your VPN / proxy OFF now (the test must use your real network).'\nif (-not $AUTO) { [void](Read-Host '  >>> Then press Enter to start') }\n$t0 = $sw.Elapsed.TotalSeconds\n\n$rips = @{}\n$p1 = New-Object System.Collections.ArrayList\nforeach ($r in $RANGES) {\n  if ($r.Split('.').Count -eq 4) { $rips[$r] = @($r) }\n  else {\n    $hs = @(); while ($hs.Count -lt $NIP) { $h = $rng.Next(1, 255); if ($hs -notcontains $h) { $hs += $h } }\n    $rips[$r] = @($hs | ForEach-Object { \"$r.$_\" })\n  }\n  foreach ($ip in $rips[$r]) { foreach ($pt in $PORTS) { [void]$p1.Add(@($ip, $pt, $false)); [void]$p1.Add(@($ip, $pt, $true)) } }\n}\nShuffle $p1\n$r1 = Invoke-Probes $p1 'phase 1/2'\n\n$sumP = @{}; $sumR = @{}; $best = @{}\nfor ($k = 0; $k -lt $p1.Count; $k++) {\n  $p = $p1[$k]; $pk = [string]$p[1]; $g = Get-RangeKey $p[0]\n  if (-not $sumP.ContainsKey($pk)) { $sumP[$pk] = @(0, 0) }\n  if (-not $sumR.ContainsKey($g)) { $sumR[$g] = @(0, 0) }\n  if ($r1[$k] -ge 0) {\n    $ix = 0; if ($p[2]) { $ix = 1 }\n    $sumP[$pk][$ix]++; $sumR[$g][$ix]++\n    $ck = '{0}|{1}|{2}' -f $g, $p[1], $p[2]\n    if (-not $best.ContainsKey($ck) -or $r1[$k] -lt $best[$ck]) { $best[$ck] = $r1[$k] }\n  }\n}\n$combos = @($best.GetEnumerator() | Sort-Object Value | Select-Object -First 60 | ForEach-Object { $_.Key })\n$p2 = New-Object System.Collections.ArrayList\nforeach ($ck in $combos) {\n  $f = $ck.Split('|'); $g = $f[0]; $pt = [int]$f[1]; $awg = ($f[2] -eq 'True')\n  $ips = @($rips[$g])\n  if ($g.Split('.').Count -eq 3) {\n    while ($ips.Count -lt $NIP + 2) { $ip = '{0}.{1}' -f $g, $rng.Next(1, 255); if ($ips -notcontains $ip) { $ips += $ip } }\n  }\n  foreach ($ip in $ips) { [void]$p2.Add(@($ip, $pt, $awg)) }\n}\n$agg = @{}\n$tries = 3\nif ($p2.Count -gt 0) {\n  for ($t = 0; $t -lt $tries; $t++) {\n    if ($t -gt 0) { Start-Sleep -Milliseconds 350 }\n    Shuffle $p2\n    $r2 = Invoke-Probes $p2 ('phase 2/2 ({0}/{1})' -f ($t + 1), $tries)\n    for ($k = 0; $k -lt $p2.Count; $k++) {\n      $p = $p2[$k]; $key = '{0}:{1}|{2}' -f $p[0], $p[1], $p[2]\n      if (-not $agg.ContainsKey($key)) { $agg[$key] = @(0, 0, 0.0) }\n      $agg[$key][0]++\n      if ($r2[$k] -ge 0) { $agg[$key][1]++; $agg[$key][2] += $r2[$k] }\n    }\n  }\n}\n$results = New-Object System.Collections.ArrayList\nforeach ($kv in $agg.GetEnumerator()) {\n  $a = $kv.Value\n  if ($a[1] -gt 0) {\n    $f = $kv.Key.Split('|'); $mode = 'wg'; if ($f[1] -eq 'True') { $mode = 'awg' }\n    [void]$results.Add([ordered]@{ ep = $f[0]; mode = $mode; rtt = [int][Math]::Round($a[2] / $a[1]); loss = [int][Math]::Floor(($a[0] - $a[1]) * 100 / $a[0]) })\n  }\n}\n$results = @($results | Sort-Object @{ e = { $_.loss } }, @{ e = { $_.rtt } } | Select-Object -First 40)\n$secs = [int]($sw.Elapsed.TotalSeconds - $t0)\n$report = [ordered]@{ v = 1; ver = 'ps1'; isp = [string]$env:WS_ISP; os = 'windows'; secs = $secs; probes = ($p1.Count + $p2.Count * $tries); results = $results; ports = $sumP; ranges = $sumR }\n\nWrite-Host ''\nif ($results.Count -eq 0) {\n  Write-Host '  No working endpoint found on this network.'\n  Write-Host '  (Is the VPN really off?  Maybe UDP is fully blocked here.)'\n} else {\n  Write-Host '  BEST ENDPOINTS'\n  Write-Host '  endpoint                mode   ping    loss'\n  foreach ($x in ($results | Select-Object -First 15)) {\n    $m = 'WG '; if ($x.mode -eq 'awg') { $m = 'AWG' }\n    Write-Host ('  {0,-22}  {1}  {2,4}ms  {3,3}%' -f $x.ep, $m, $x.rtt, $x.loss)\n  }\n}\nWrite-Host ''\nWrite-Host ('  done in {0}s - {1} probes' -f $secs, $report.probes)\nWrite-Host ''\n$json = $report | ConvertTo-Json -Depth 6 -Compress\ntry { Set-Content -Path 'god-warpscan.json' -Value $json } catch {}\n$sent = $false\nfor ($a = 0; $a -lt 6 -and -not $sent; $a++) {\n  try {\n    [void](Invoke-RestMethod -Uri $REP -Method Post -Body ([Text.Encoding]::UTF8.GetBytes($json)) -ContentType 'application/json' -UserAgent 'god-warpscan' -TimeoutSec 20)\n    $sent = $true\n    Write-Host '  Results sent to the panel. Open the panel and press refresh.'\n  } catch {\n    Write-Host ('  Could not reach the panel ({0}).' -f $_.Exception.Message)\n    if ($AUTO) { break }\n    $q = Read-Host '  Turn your VPN ON and press Enter to retry (q = quit)'\n    if ($q -eq 'q') { break }\n  }\n}\nif (-not $sent) {\n  $mini = [ordered]@{ v = 1; results = @($results | Select-Object -First 20); isp = $report.isp } | ConvertTo-Json -Depth 5 -Compress\n  Write-Host ''\n  Write-Host '  Paste this code into the panel (WARP > accurate test > paste code):'\n  Write-Host ''\n  Write-Host ('GWS1:' + [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($mini)))\n}\nWrite-Host ''\n";
var B2S_IV = [0x6A09E667, 0xBB67AE85, 0x3C6EF372, 0xA54FF53A, 0x510E527F, 0x9B05688C, 0x1F83D9AB, 0x5BE0CD19];
var B2S_SIG = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], [14, 10, 4, 8, 9, 15, 13, 6, 1, 12, 0, 2, 11, 7, 5, 3],
  [11, 8, 12, 0, 5, 2, 15, 13, 10, 14, 3, 6, 7, 1, 9, 4], [7, 9, 3, 1, 13, 12, 11, 14, 2, 6, 5, 10, 4, 0, 15, 8],
  [9, 0, 5, 7, 2, 4, 10, 15, 14, 1, 11, 12, 6, 8, 3, 13], [2, 12, 6, 10, 0, 11, 8, 3, 4, 13, 7, 5, 15, 14, 1, 9],
  [12, 5, 1, 15, 14, 13, 4, 10, 0, 7, 6, 3, 9, 2, 8, 11], [13, 11, 7, 14, 12, 1, 3, 9, 5, 0, 15, 4, 8, 6, 2, 10],
  [6, 15, 14, 9, 11, 3, 0, 8, 12, 2, 13, 7, 1, 4, 10, 5], [10, 2, 8, 4, 7, 6, 1, 5, 15, 11, 9, 14, 3, 12, 13, 0]
];
function wsRor(x, n) {
  return ((x >>> n) | (x << (32 - n))) >>> 0;
}
function wsG(v, a, b, c, d, x, y) {
  v[a] = (v[a] + v[b] + x) >>> 0; v[d] = wsRor(v[d] ^ v[a], 16);
  v[c] = (v[c] + v[d]) >>> 0; v[b] = wsRor(v[b] ^ v[c], 12);
  v[a] = (v[a] + v[b] + y) >>> 0; v[d] = wsRor(v[d] ^ v[a], 8);
  v[c] = (v[c] + v[d]) >>> 0; v[b] = wsRor(v[b] ^ v[c], 7);
}
function blake2s(data, outLen, key) {
  outLen = outLen || 32;
  key = key || new Uint8Array(0);
  const h = B2S_IV.slice();
  h[0] = (h[0] ^ 0x01010000 ^ (key.length << 8) ^ outLen) >>> 0;
  let buf = data;
  if (key.length) {
    buf = new Uint8Array(64 + data.length);
    buf.set(key);
    buf.set(data, 64);
  }
  const n = Math.max(1, Math.ceil(buf.length / 64));
  const v = new Array(16), m = new Array(16);
  for (let b = 0; b < n; b++) {
    const last = b === n - 1;
    const blk = new Uint8Array(64);
    blk.set(buf.subarray(b * 64, Math.min(buf.length, b * 64 + 64)));
    const t = last ? buf.length : (b + 1) * 64;
    for (let i = 0; i < 16; i++) m[i] = (blk[i * 4] | (blk[i * 4 + 1] << 8) | (blk[i * 4 + 2] << 16) | (blk[i * 4 + 3] << 24)) >>> 0;
    for (let i = 0; i < 8; i++) { v[i] = h[i]; v[i + 8] = B2S_IV[i]; }
    v[12] = (v[12] ^ t) >>> 0;
    if (last) v[14] = (~v[14]) >>> 0;
    for (let r = 0; r < 10; r++) {
      const s = B2S_SIG[r];
      wsG(v, 0, 4, 8, 12, m[s[0]], m[s[1]]); wsG(v, 1, 5, 9, 13, m[s[2]], m[s[3]]);
      wsG(v, 2, 6, 10, 14, m[s[4]], m[s[5]]); wsG(v, 3, 7, 11, 15, m[s[6]], m[s[7]]);
      wsG(v, 0, 5, 10, 15, m[s[8]], m[s[9]]); wsG(v, 1, 6, 11, 12, m[s[10]], m[s[11]]);
      wsG(v, 2, 7, 8, 13, m[s[12]], m[s[13]]); wsG(v, 3, 4, 9, 14, m[s[14]], m[s[15]]);
    }
    for (let i = 0; i < 8; i++) h[i] = (h[i] ^ v[i] ^ v[i + 8]) >>> 0;
  }
  const out = new Uint8Array(32);
  for (let i = 0; i < 8; i++) { out[i * 4] = h[i] & 255; out[i * 4 + 1] = (h[i] >>> 8) & 255; out[i * 4 + 2] = (h[i] >>> 16) & 255; out[i * 4 + 3] = h[i] >>> 24; }
  return out.slice(0, outLen);
}
function wsCat() {
  let n = 0;
  for (let i = 0; i < arguments.length; i++) n += arguments[i].length;
  const o = new Uint8Array(n);
  let p = 0;
  for (let i = 0; i < arguments.length; i++) { o.set(arguments[i], p); p += arguments[i].length; }
  return o;
}
function wsHmac(key, data) {
  const k = new Uint8Array(64);
  k.set(key.length > 64 ? blake2s(key) : key);
  const ip = new Uint8Array(64), op = new Uint8Array(64);
  for (let i = 0; i < 64; i++) { ip[i] = k[i] ^ 0x36; op[i] = k[i] ^ 0x5c; }
  return blake2s(wsCat(op, blake2s(wsCat(ip, data))));
}
function wsKdf2(c, input) {
  const t0 = wsHmac(c, input);
  const t1 = wsHmac(t0, new Uint8Array([1]));
  const t2 = wsHmac(t0, wsCat(t1, new Uint8Array([2])));
  return [t1, t2];
}
function wsChachaBlock(key, counter, nonce) {
  const c = [0x61707865, 0x3320646e, 0x79622d32, 0x6b206574];
  const s = new Array(16);
  for (let i = 0; i < 4; i++) s[i] = c[i];
  for (let i = 0; i < 8; i++) s[4 + i] = (key[i * 4] | (key[i * 4 + 1] << 8) | (key[i * 4 + 2] << 16) | (key[i * 4 + 3] << 24)) >>> 0;
  s[12] = counter >>> 0;
  for (let i = 0; i < 3; i++) s[13 + i] = (nonce[i * 4] | (nonce[i * 4 + 1] << 8) | (nonce[i * 4 + 2] << 16) | (nonce[i * 4 + 3] << 24)) >>> 0;
  const x = s.slice();
  const rl = function (v, n) { return ((v << n) | (v >>> (32 - n))) >>> 0; };
  const q = function (a, b, cc, d) {
    x[a] = (x[a] + x[b]) >>> 0; x[d] = rl(x[d] ^ x[a], 16);
    x[cc] = (x[cc] + x[d]) >>> 0; x[b] = rl(x[b] ^ x[cc], 12);
    x[a] = (x[a] + x[b]) >>> 0; x[d] = rl(x[d] ^ x[a], 8);
    x[cc] = (x[cc] + x[d]) >>> 0; x[b] = rl(x[b] ^ x[cc], 7);
  };
  for (let r = 0; r < 10; r++) {
    q(0, 4, 8, 12); q(1, 5, 9, 13); q(2, 6, 10, 14); q(3, 7, 11, 15);
    q(0, 5, 10, 15); q(1, 6, 11, 12); q(2, 7, 8, 13); q(3, 4, 9, 14);
  }
  const out = new Uint8Array(64);
  for (let i = 0; i < 16; i++) {
    const w = (x[i] + s[i]) >>> 0;
    out[i * 4] = w & 255; out[i * 4 + 1] = (w >>> 8) & 255; out[i * 4 + 2] = (w >>> 16) & 255; out[i * 4 + 3] = w >>> 24;
  }
  return out;
}
function wsLeBig(b) {
  let r = 0n;
  for (let i = b.length - 1; i >= 0; i--) r = (r << 8n) | BigInt(b[i]);
  return r;
}
function wsPoly1305(key, msg) {
  const r = wsLeBig(key.subarray(0, 16)) & 0x0ffffffc0ffffffc0ffffffc0fffffffn;
  const s = wsLeBig(key.subarray(16, 32));
  const p = (1n << 130n) - 5n;
  let acc = 0n;
  for (let i = 0; i < msg.length; i += 16) {
    const blk = msg.subarray(i, Math.min(i + 16, msg.length));
    const n = wsLeBig(blk) + (1n << BigInt(8 * blk.length));
    acc = ((acc + n) * r) % p;
  }
  acc = (acc + s) & ((1n << 128n) - 1n);
  const out = new Uint8Array(16);
  for (let i = 0; i < 16; i++) { out[i] = Number(acc & 255n); acc >>= 8n; }
  return out;
}
function wsAead(key, pt, aad) {
  const nonce = new Uint8Array(12);
  const pk = wsChachaBlock(key, 0, nonce).subarray(0, 32);
  const ct = new Uint8Array(pt.length);
  for (let i = 0; i < pt.length; i += 64) {
    const ks = wsChachaBlock(key, 1 + i / 64, nonce);
    for (let j = 0; j < 64 && i + j < pt.length; j++) ct[i + j] = pt[i + j] ^ ks[j];
  }
  const pad = function (n) { return new Uint8Array((16 - (n % 16)) % 16); };
  const lens = new Uint8Array(16);
  lens[0] = aad.length & 255; lens[1] = aad.length >>> 8; lens[8] = ct.length & 255; lens[9] = ct.length >>> 8;
  return wsCat(ct, wsPoly1305(pk, wsCat(aad, pad(aad.length), ct, pad(ct.length), lens)));
}
function wsB64d(s) {
  const b = atob(String(s || "").trim());
  const o = new Uint8Array(b.length);
  for (let i = 0; i < b.length; i++) o[i] = b.charCodeAt(i);
  return o;
}
async function wsPrivKey(raw) {
  const pre = [0x30, 0x2e, 0x02, 0x01, 0x00, 0x30, 0x05, 0x06, 0x03, 0x2b, 0x65, 0x6e, 0x04, 0x22, 0x04, 0x20];
  return crypto.subtle.importKey("pkcs8", wsCat(new Uint8Array(pre), raw), { name: "X25519" }, true, ["deriveBits"]);
}
async function wsDH(privKey, pubRaw) {
  const pub = await crypto.subtle.importKey("raw", pubRaw, { name: "X25519" }, true, []);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: "X25519", public: pub }, privKey, 256));
}
/* n بستهٔ Handshake Initiation (۱۴۸ بایت) با timestamp صعودی؛ mac1 روی بایت‌های رزرو صفر و بعد درج reserved (مثل Xray) */
async function wsPackets(acc, n) {
  const sraw = wsB64d(acc.priv);
  const peer = wsB64d(acc.peerPub || WARP_PUB);
  const sKey = await wsPrivKey(sraw);
  const jwk = await crypto.subtle.exportKey("jwk", sKey);
  const spub = wsB64d(String(jwk.x).replace(/-/g, "+").replace(/_/g, "/") + "=");
  const eph = await crypto.subtle.generateKey({ name: "X25519" }, true, ["deriveBits"]);
  const epub = new Uint8Array(await crypto.subtle.exportKey("raw", eph.publicKey));
  const te = new TextEncoder();
  let C = blake2s(te.encode("Noise_IKpsk2_25519_ChaChaPoly_BLAKE2s"));
  let H = blake2s(wsCat(C, te.encode("WireGuard v1 zx2c4 Jason@zx2c4.com")));
  H = blake2s(wsCat(H, peer));
  C = wsHmac(wsHmac(C, epub), new Uint8Array([1]));
  H = blake2s(wsCat(H, epub));
  let kk = wsKdf2(C, await wsDH(eph.privateKey, peer));
  C = kk[0];
  const encS = wsAead(kk[1], spub, H);
  H = blake2s(wsCat(H, encS));
  kk = wsKdf2(C, await wsDH(sKey, peer));
  const tsKey = kk[1];
  const mk = blake2s(wsCat(te.encode("mac1----"), peer));
  let res = [0, 0, 0];
  try {
    const cid = wsB64d(acc.client_id || "");
    if (cid.length >= 3) res = [cid[0], cid[1], cid[2]];
  } catch (e) {}
  const out = [];
  const now = Date.now();
  for (let i = 0; i < n; i++) {
    const ms = now + i;
    const ts = new Uint8Array(12);
    let sec = 0x400000000000000an + BigInt(Math.floor(ms / 1000));
    for (let j = 7; j >= 0; j--) { ts[j] = Number(sec & 255n); sec >>= 8n; }
    const ns = (ms % 1000) * 1000000 + i;
    ts[8] = ns >>> 24; ts[9] = (ns >>> 16) & 255; ts[10] = (ns >>> 8) & 255; ts[11] = ns & 255;
    const encT = wsAead(tsKey, ts, H);
    const msg = new Uint8Array(148);
    msg[0] = 1;
    crypto.getRandomValues(msg.subarray(4, 8));
    msg.set(epub, 8);
    msg.set(encS, 40);
    msg.set(encT, 88);
    msg.set(blake2s(msg.subarray(0, 116), 16, mk), 116);
    msg[1] = res[0]; msg[2] = res[1]; msg[3] = res[2];
    out.push(u8b64(msg));
  }
  return out;
}
async function wsSig(acc, u, exp) {
  const k = await crypto.subtle.importKey("raw", wsB64d(acc.priv), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  const sg = new Uint8Array(await crypto.subtle.sign("HMAC", k, new TextEncoder().encode("ws1." + u + "." + exp)));
  let h = "";
  for (let i = 0; i < 10; i++) h += (sg[i] < 16 ? "0" : "") + sg[i].toString(16);
  return h;
}
async function wsMakeTok(uuid, acc) {
  const u = String(uuid).replace(/-/g, "").toLowerCase().slice(0, 12);
  const exp = (Math.floor(Date.now() / 1000) + 3 * 86400).toString(36);
  return u + "-" + exp + "-" + (await wsSig(acc, u, exp));
}
async function wsCheckTok(env, tok) {
  const m = /^([0-9a-f]{12})-([0-9a-z]{4,8})-([0-9a-f]{20})$/.exec(String(tok || ""));
  if (!m) return null;
  if (parseInt(m[2], 36) < Date.now() / 1000) return null;
  const all = await warpAll(env);
  for (const id in all) {
    if (String(id).replace(/-/g, "").toLowerCase().slice(0, 12) !== m[1]) continue;
    const acc = all[id];
    if (!acc || !acc.priv) continue;
    if ((await wsSig(acc, m[1], m[2])) === m[3]) return { uuid: id, acc: acc };
  }
  return null;
}
function wsClean(r, req) {
  const out = { at: Date.now(), isp: String(r.isp || "").slice(0, 40), os: String(r.os || "").slice(0, 24), secs: r.secs | 0, probes: r.probes | 0, results: [], ports: {}, ranges: {} };
  const cf = (req && req.cf) || {};
  out.asn = String(cf.asOrganization || "").slice(0, 60);
  out.cc = String(cf.country || "").slice(0, 3);
  out.city = String(cf.city || "").slice(0, 30);
  (Array.isArray(r.results) ? r.results : []).slice(0, 40).forEach(function (x) {
    const ep = String((x && x.ep) || "");
    if (!/^\d{1,3}(\.\d{1,3}){3}:\d{1,5}$/.test(ep)) return;
    out.results.push({ ep: ep, mode: x.mode === "awg" ? "awg" : "wg", rtt: Math.max(0, Math.min(9999, x.rtt | 0)), loss: Math.max(0, Math.min(100, x.loss | 0)) });
  });
  const pc = function (src, dst, re) {
    if (!src || typeof src !== "object") return;
    Object.keys(src).slice(0, 80).forEach(function (k) {
      const v = src[k];
      if (re.test(k) && Array.isArray(v)) dst[k] = [v[0] | 0, v[1] | 0];
    });
  };
  pc(r.ports, out.ports, /^\d{1,5}$/);
  pc(r.ranges, out.ranges, /^\d{1,3}(\.\d{1,3}){2,3}$/);
  return out;
}
async function wsPublic(req, env, path, method) {
  const m = /^\/_my\/api\/ws\/([0-9a-z-]{30,48})(\.py|\.ps1)?$/.exec(path);
  if (!m) return null;
  const t = await wsCheckTok(env, m[1]);
  if (!t) return new Response("token expired or invalid - make a new command in the panel\n", { status: 403, headers: { [_k(54)]: "text/plain; charset=utf-8" } });
  if (method === "GET" && m[2]) {
    const pk = await wsPackets(t.acc, 32);
    const rep = new URL(req.url).origin + "/_my/api/ws/" + m[1];
    const tpl = m[2] === ".py" ? WS_PY : WS_PS;
    const body = tpl.split("__PKTS__").join(pk.join(",")).split("__REP__").join(rep).split("__RANGES__").join(WS_RANGES).split("__PORTS__").join(WS_PORTS);
    return new Response(body, { headers: { [_k(54)]: "text/plain; charset=utf-8", "cache-control": "no-store" } });
  }
  if (method === "POST" && !m[2]) {
    const txt = await req.text();
    if (txt.length > 120000) return jout({ error: "too large" }, 413);
    let r;
    try { r = JSON.parse(txt); } catch (e) { return jout({ error: "bad json" }, 400); }
    const rep = wsClean(r || {}, req);
    rep.uuid = t.uuid;
    const list = await kvGet(env, WS_KV, []);
    const arr = Array.isArray(list) ? list : [];
    arr.unshift(rep);
    await kvSet(env, WS_KV, arr.slice(0, 8));
    return jout({ ok: true, n: rep.results.length });
  }
  return jout({ error: "method" }, 405);
}
async function wsAdmin(req, env) {
  const body = await readBody(req);
  const act = String(body.action || "");
  if (act === "token") {
    const all = await warpAll(env);
    const uuid = String(body.uuid || "");
    const acc = all[uuid];
    if (!acc || !acc.priv) return jout({ error: "این کاربر اکانت وارپ ندارد — اول «اکانت جدید» بسازید" }, 400);
    const tok = await wsMakeTok(uuid, acc);
    return jout({ ok: true, tok: tok, base: new URL(req.url).origin + "/_my/api/ws/" + tok });
  }
  if (act === "reports") return jout({ ok: true, reports: await kvGet(env, WS_KV, []) });
  if (act === "clear") {
    await kvSet(env, WS_KV, []);
    return jout({ ok: true });
  }
  return jout({ error: "action" }, 400);
}

/* ================= دسته‌های اندپوینت وارپ (GOD WARP Categories) =================
   «عمومی» = همان warpEndpoints تنظیمات (حذف‌نشدنی). دسته‌های دلخواه + انتخاب دسته برای هر کاربر در KV «warp_cats».
   کاربری که دسته‌ای برایش انتخاب نشده، «عمومی» می‌گیرد. */
var WC_KV = "warp_cats";
var WC_GEN = "general";
var WC_EP_RE = /^[^\s:\/]+:\d{2,5}$|^\[?[0-9a-fA-F:.]+\]?:\d{2,5}$/;
async function wcGet(env) {
  const d = await kvGet(env, WC_KV, null);
  const o = d && typeof d === "object" ? d : {};
  return { cats: Array.isArray(o.cats) ? o.cats : [], users: o.users && typeof o.users === "object" ? o.users : {} };
}
function wcEpsClean(list) {
  const out = [];
  (Array.isArray(list) ? list : String(list || "").split(/[\s,]+/)).forEach(function (x) {
    const v = String(x || "").trim();
    if (v && WC_EP_RE.test(v) && out.indexOf(v) < 0 && out.length < 10) out.push(v);
  });
  return out;
}
function wcUserCats(wc, uuid) {
  const ids = wc.users[String(uuid || "")];
  const ok = (Array.isArray(ids) ? ids : []).filter(function (id) {
    return id === WC_GEN || wc.cats.some(function (c) { return c.id === id; });
  });
  return ok.length ? ok : [WC_GEN];
}
function wcEps(wc, id, settings) {
  if (id === WC_GEN) return settings.warpEndpoints && settings.warpEndpoints.length ? settings.warpEndpoints.slice(0, 10) : [WARP_EP_DEF];
  const c = wc.cats.find(function (x) { return x.id === id; });
  return c && c.eps && c.eps.length ? c.eps.slice(0, 10) : null;
}
function wcName(wc, id) {
  if (id === WC_GEN) return "عمومی";
  const c = wc.cats.find(function (x) { return x.id === id; });
  return c ? c.name : id;
}
async function wcAdmin(req, env) {
  const body = await readBody(req);
  const act = String(body.action || "get");
  const wc = await wcGet(env);
  const save = function () { return kvSet(env, WC_KV, wc); };
  if (act === "get") return jout({ ok: true, cats: wc.cats, users: wc.users });
  if (act === "save-cat") {
    const name = String(body.name || "").trim().slice(0, 24);
    const eps = wcEpsClean(body.eps);
    let id = String(body.id || "");
    if (id === WC_GEN) return jout({ error: "دستهٔ عمومی از ذخیرهٔ تنظیمات وارپ ذخیره می‌شود" }, 400);
    let c = id ? wc.cats.find(function (x) { return x.id === id; }) : null;
    if (id && !c) return jout({ error: "دسته پیدا نشد" }, 404);
    if (!c) {
      if (!name) return jout({ error: "اسم دسته را بنویسید" }, 400);
      if (wc.cats.length >= 12) return jout({ error: "حداکثر ۱۲ دسته" }, 400);
      if (name === "عمومی" || wc.cats.some(function (x) { return x.name === name; })) return jout({ error: "دسته‌ای با این اسم هست" }, 400);
      c = { id: "c" + randToken(7), name: name, eps: [] };
      wc.cats.push(c);
    } else if (name) {
      if (name === "عمومی" || wc.cats.some(function (x) { return x !== c && x.name === name; })) return jout({ error: "دسته‌ای با این اسم هست" }, 400);
      c.name = name;
    }
    if (body.eps !== undefined) c.eps = eps;
    await save();
    return jout({ ok: true, cat: c, cats: wc.cats, users: wc.users });
  }
  if (act === "del-cat") {
    const id = String(body.id || "");
    if (id === WC_GEN) return jout({ error: "دستهٔ عمومی حذف نمی‌شود" }, 400);
    wc.cats = wc.cats.filter(function (x) { return x.id !== id; });
    Object.keys(wc.users).forEach(function (u) {
      wc.users[u] = (wc.users[u] || []).filter(function (x) { return x !== id; });
      if (!wc.users[u].length) delete wc.users[u];
    });
    await save();
    return jout({ ok: true, cats: wc.cats, users: wc.users });
  }
  if (act === "set-user") {
    const uuid = String(body.uuid || "");
    if (!/^[0-9a-f-]{36}$/i.test(uuid)) return jout({ error: "کاربر نامعتبر" }, 400);
    const ids = (Array.isArray(body.ids) ? body.ids : []).map(String).filter(function (id, i, a) {
      return a.indexOf(id) === i && (id === WC_GEN || wc.cats.some(function (c) { return c.id === id; }));
    });
    if (!ids.length || (ids.length === 1 && ids[0] === WC_GEN)) delete wc.users[uuid];
    else wc.users[uuid] = ids;
    await save();
    return jout({ ok: true, users: wc.users });
  }
  return jout({ error: "action" }, 400);
}

/* ================= دسته‌های آی‌پی تمیز اپراتورها (GOD IP Categories) =================
   ۶ اپراتورِ برچسب کاربر (همراه اول، ایرانسل، …) دسته‌های پیش‌فرض‌اند (حذف‌نشدنی) + دسته‌های دلخواه.
   کاربری که اپراتور دارد و ipn>0: با هر درخواست اشتراک ipn آی‌پی رندوم از دستهٔ اپراتورش
   برای همهٔ پورت‌هایش کانفیگ اضافه می‌گیرد. بقیهٔ کانفیگ‌ها دست نمی‌خورند. */
var IPC_KV = "ip_cats";
var IPC_DEF = ["mci", "irancell", "rightel", "mkb", "fiber", "modem"];
var IPC_ID_RE = /^c[a-z0-9]{7}$/;
var IPC_MAX_IPS = 100;
var IPC_MAX_CATS = 20;
var __IPC = null;
function ipcTag(v) {
  return String(v || "").toUpperCase().replace(/[^A-Z0-9_-]+/g, "").slice(0, 16);
}
var __IPC_AT = 0;
function ipcNorm(o) {
  o = o && typeof o === "object" ? o : {};
  const src = Array.isArray(o.cats) ? o.cats.filter(function (c) { return c && c.id; }) : [];
  const out = [];
  IPC_DEF.forEach(function (id) {
    const c = src.find(function (x) { return x.id === id; });
    out.push({ id: id, name: String((c && c.name) || (Zt[id] && Zt[id].fa) || id), tag: ipcTag(c && c.tag) || id.toUpperCase(), ips: c && Array.isArray(c.ips) ? c.ips : [] });
  });
  src.forEach(function (c) {
    if (IPC_DEF.indexOf(c.id) < 0 && IPC_ID_RE.test(c.id)) out.push({ id: c.id, name: String(c.name || c.id), tag: ipcTag(c.tag), ips: Array.isArray(c.ips) ? c.ips : [] });
  });
  return { cats: out };
}
async function ipcGet(env) {
  return ipcNorm(await kvGet(env, IPC_KV, null));
}
async function ipcLoad(env) {
  if (__IPC && Date.now() - __IPC_AT < 20000) return __IPC;
  try {
    __IPC = await ipcGet(env);
  } catch (e) {
    __IPC = __IPC || ipcNorm(null);
  }
  __IPC_AT = Date.now();
  return __IPC;
}
function ipcOps() {
  const o = {};
  (__IPC || ipcNorm(null)).cats.forEach(function (c) { o[c.id] = { fa: c.name }; });
  return o;
}
function ipcIpOk(v) {
  if (/^(25[0-5]|2[0-4]\d|1?\d?\d)(\.(25[0-5]|2[0-4]\d|1?\d?\d)){3}$/.test(v)) return true;
  return /^(?=.{3,253}$)([a-zA-Z0-9]([a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,24}$/.test(v);
}
function ipcClean(list, base) {
  const out = Array.isArray(base) ? base.slice() : [];
  (Array.isArray(list) ? list : String(list || "").split(/[\s,]+/)).forEach(function (x) {
    let v = String(x || "").trim();
    if (v && ipcIpOk(v) && out.indexOf(v) < 0 && out.length < IPC_MAX_IPS) out.push(v);
  });
  return out;
}
function ipcN(v) {
  const n = Math.round(+v || 0);
  return n > 0 ? Math.min(5, n) : 0;
}
function ipcPick(user) {
  const op = String((user && user.operator) || "");
  const n = ipcN(user && user.ipn);
  if (!op || !n || !__IPC) return null;
  const c = __IPC.cats.find(function (x) { return x.id === op; });
  if (!c || !c.ips || !c.ips.length) return null;
  const a = c.ips.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i];
    a[i] = a[j];
    a[j] = t;
  }
  return { name: c.name, tag: c.tag || "", ips: a.slice(0, n) };
}
async function ipcAdmin(req, env) {
  const body = await readBody(req);
  const act = String(body.action || "get");
  const d = await ipcGet(env);
  const done = async function (extra) {
    if (!(await kvSet(env, IPC_KV, d))) return jout({ error: "ذخیره در KV ناموفق بود" }, 500);
    __IPC = d;
    __IPC_AT = Date.now();
    return jout(Object.assign({ ok: true, cats: d.cats }, extra || {}));
  };
  const find = function (id) { return d.cats.find(function (x) { return x.id === id; }); };
  if (act === "get") return jout({ ok: true, cats: d.cats, defs: IPC_DEF });
  if (act === "save-cat") {
    const name = String(body.name || "").trim().slice(0, 24);
    let c = body.id ? find(String(body.id)) : null;
    if (body.id && !c) return jout({ error: "دسته پیدا نشد" }, 404);
    if (!c) {
      if (!name) return jout({ error: "اسم دسته را بنویسید" }, 400);
      if (d.cats.length >= IPC_MAX_CATS) return jout({ error: "حداکثر " + IPC_MAX_CATS + " دسته" }, 400);
      if (d.cats.some(function (x) { return x.name === name; })) return jout({ error: "دسته‌ای با این اسم هست" }, 400);
      c = { id: "c" + randToken(7), name: name, tag: "", ips: [] };
      d.cats.push(c);
    } else if (name && name !== c.name) {
      if (d.cats.some(function (x) { return x !== c && x.name === name; })) return jout({ error: "دسته‌ای با این اسم هست" }, 400);
      c.name = name;
    }
    if (body.tag !== undefined) c.tag = ipcTag(body.tag) || (IPC_DEF.indexOf(c.id) >= 0 ? c.id.toUpperCase() : "");
    if (body.ips !== undefined) c.ips = ipcClean(body.ips);
    return done({ cat: c });
  }
  if (act === "add-ips") {
    const c = find(String(body.id || ""));
    if (!c) return jout({ error: "دسته پیدا نشد" }, 404);
    const before = c.ips.length;
    c.ips = ipcClean(body.ips, c.ips);
    return done({ cat: c, added: c.ips.length - before });
  }
  if (act === "del-cat") {
    const id = String(body.id || "");
    if (IPC_DEF.indexOf(id) >= 0) return jout({ error: "دسته‌های پیش‌فرض اپراتورها حذف نمی‌شوند (فقط تغییر اسم یا خالی کردن)" }, 400);
    const i = d.cats.findIndex(function (x) { return x.id === id; });
    if (i < 0) return jout({ error: "دسته پیدا نشد" }, 404);
    d.cats.splice(i, 1);
    return done();
  }
  return jout({ error: "عملیات نامعتبر" }, 400);
}
function ipcLinks(user, host, port0, tag, fpv) {
  /* کانفیگ‌های اضافهٔ دستهٔ اپراتور: هر آی‌پی × هر پورت کاربر — با هر درخواست رندوم تازه */
  const pk = ipcPick(user);
  if (!pk) return [];
  const out = [];
  const lbl = pk.tag || pk.name.replace(/\s+/g, "_");
  pk.ips.forEach(function (ip) {
    port0.forEach(function (pt) {
      const nm = "★ GOD" + tag + "-" + user.name + "-" + lbl + "-" + (pt.tls ? "TLS" : "P") + "-" + pt.port + "-" + ip;
      out.push(Qt(user.uuid, ip, pt.port, pt.tls, host, nm, null, fpv));
    });
  });
  return out;
}

async function handleMyRoute(req, env, ctx, originalFetch) {
  const url = new URL(req.url);
  const path = url.pathname;
  const method = req.method;
  if (path === '/_my/status' && method === 'GET') {
    const st = await getGodState(env);
    return new Response(statusPageHTML(st), {
      headers: {
        [_k(54)]: _k(236)
      }
    });
  }
  if (path === '/_my/banner' && method === 'GET') {
    const st = await getGodState(env);
    return jout({
      maint: st.maint,
      announce: st.announce
    });
  }
  if (path.indexOf('/_my/api/ws/') === 0) {
    const wsr = await wsPublic(req, env, path, method);
    if (wsr) return wsr;
  }
  const admin = await isAdmin(req, env, ctx, originalFetch);
  if (path === '/_my/api/warpscan' && method === 'POST') {
    if (!admin) return jout({
      error: 'unauthorized'
    }, 401);
    return wsAdmin(req, env);
  }
  if (path === '/_my/api/warpcats' && method === 'POST') {
    if (!admin) return jout({
      error: 'unauthorized'
    }, 401);
    return wcAdmin(req, env);
  }
  if (path === '/_my/api/ipcats' && method === 'POST') {
    if (!admin) return jout({
      error: 'unauthorized'
    }, 401);
    return ipcAdmin(req, env);
  }
  if (path === '/_my/api/frag' && method === _k(53)) {
    if (!admin) return jout({
      error: 'unauthorized'
    }, 401);
    const body = await readBody(req);
    const g = await godProfile(env);
    const act = body.action || _k(90);
    if (act === 'cfg') {
      let txt = String(body.cfg || '').trim();
      if (!txt) txt = PROFILE_DEF;
      let obj;
      try {
        obj = JSON.parse(txt);
      } catch (e) {
        return jout({
          error: 'JSON نامعتبر است'
        }, 400);
      }
      if (!obj || typeof obj !== _k(104) || Array.isArray(obj)) return jout({
        error: 'باید یک شیء JSON باشد'
      }, 400);
      await kvSet(env, _k(239), {
        cfg: JSON.stringify(obj),
        users: g.users
      });
      return jout({
        ok: true,
        cfg: JSON.stringify(obj)
      });
    }
    const us = (await kvGet(env, 'panel_users', {
      users: []
    })).users || [];
    const names = {};
    us.forEach(function (u) {
      if (g.users[String(u.uuid).toLowerCase()]) names[u.name] = true;
    });
    return jout({
      ok: true,
      users: names,
      cfg: g.cfg,
      def: PROFILE_DEF
    });
  }
  if (path === '/_my/api/nodes' && method === _k(53)) {
    if (!admin) return jout({
      error: 'unauthorized'
    }, 401);
    const body = await readBody(req);
    const d = await godNodes(env);
    const act = body.action || _k(90);
    const save = function () {
      return kvSet(env, 'god_nodes', d);
    };
    if (act === 'add') {
      const host = nodeHostClean(body.host);
      const name = (body.name || '').toString().trim().slice(0, 40) || host;
      const secret = (body.secret || '').toString().trim();
      if (d.nodes.length >= 8) return jout({
        error: 'حداکثر ۸ نود'
      }, 400);
      if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(host)) return jout({
        error: 'دامنه‌ی نود نامعتبر است'
      }, 400);
      if (secret.length < 16) return jout({
        error: 'رمز نود (NODE_SECRET) حداقل ۱۶ کاراکتر باشد'
      }, 400);
      if (d.nodes.some(function (n) {
        return n.host === host;
      })) return jout({
        error: 'این نود قبلاً اضافه شده'
      }, 400);
      const node = {
        id: randToken(6),
        name: name,
        host: host,
        secret: secret
      };
      const ping = await nodeCall(node, '/_my/api/node/ping', 'GET');
      d.nodes.push(node);
      await save();
      return jout({
        ok: true,
        ping: ping.ok,
        pingError: ping.ok ? '' : nodeErr(ping)
      });
    }
    if (act === 'test') {
      const nid13 = (body.id || '').toString();
      const nd13 = d.nodes.find(function (n) {
        return n.id === nid13;
      });
      if (!nd13) return jout({
        error: 'نود پیدا نشد'
      }, 400);
      const ping13 = await nodeCall(nd13, '/_my/api/node/ping', 'GET');
      return jout({
        ok: true,
        ping: ping13.ok,
        pingError: ping13.ok ? '' : nodeErr(ping13)
      });
    }
    if (act === 'del') {
      d.nodes = d.nodes.filter(function (n) {
        return n.id !== body.id;
      });
      Object.keys(d.assign).forEach(function (k) {
        if (d.assign[k] === body.id) delete d.assign[k];
      });
      await save();
      return jout({
        ok: true
      });
    }
    if (act === 'assign') {
      const uid = (body.uuid || '').toString();
      const nid = (body.node || '').toString();
      if (nid && !d.nodes.some(function (n) {
        return n.id === nid;
      })) return jout({
        error: 'نود پیدا نشد'
      }, 400);
      if (nid) d.assign[uid] = nid;else delete d.assign[uid];
      await save();
      const r = await nodesPush(env);
      return jout({
        ok: true,
        sync: r
      });
    }
    if (act === 'setdomain') {
      const nid = (body.id || '').toString();
      const nd = d.nodes.find(function (n) {
        return n.id === nid;
      });
      if (!nd) return jout({
        error: 'نود پیدا نشد'
      }, 400);
      const dom = (body.domain || '').toString().trim().toLowerCase().replace(/^https?:\/\//i, '').replace(/[\/?#].*$/, '');
      if (dom && !/^[a-z0-9.-]+\.[a-z]{2,}$/.test(dom)) return jout({
        error: 'دامنه نامعتبر است'
      }, 400);
      nd.domain = dom || '';
      await save();
      return jout({
        ok: true,
        domain: nd.domain
      });
    }
    if (act === 'move_all') {
      const nid = (body.node || '').toString();
      if (nid && !d.nodes.some(function (n3) { return n3.id === nid; })) return jout({ error: 'نود پیدا نشد' }, 400);
      const us = (await kvGet(env, 'panel_users', { users: [] })).users || [];
      us.forEach(function (u) { if (nid) d.assign[u.uuid] = nid; else delete d.assign[u.uuid]; });
      await save();
      const r = await nodesPush(env);
      return jout({ ok: true, moved: us.length, sync: r });
    }
    if (act === 'sync') {
      const a = await nodesPush(env);
      const b = await nodesPull(env);
      return jout({
        ok: true,
        push: a,
        pull: b
      });
    }
    if (act === 'ping') {
      const out = {};
      await Promise.all(d.nodes.map(async function (n) {
        const r = await nodeCall(n, '/_my/api/node/ping', 'GET');
        out[n.id] = r.ok ? {
          ok: true
        } : {
          ok: false,
          error: nodeErr(r)
        };
      }));
      return jout({
        ok: true,
        ping: out
      });
    }
    const users = (await kvGet(env, 'panel_users', {
      users: []
    })).users || [];
    const stats = await kvGet(env, 'god_node_stats', {});
    return jout({
      ok: true,
      stats: stats,
      nodes: d.nodes.map(function (n) {
        return {
          id: n.id,
          name: n.name,
          host: n.host,
          domain: n.domain || ''
        };
      }),
      users: users.map(function (u) {
        return {
          uuid: u.uuid,
          name: u.name,
          node: d.assign[u.uuid] || ''
        };
      })
    });
  }
  if (path === '/_my/api/user' && method === _k(53)) {
    if (!admin) return jout({
      error: 'unauthorized'
    }, 401);
    const body = await readBody(req);
    const name = (body.name || '').toString().trim();
    if (!/^[A-Za-z0-9_.-]{3,32}$/.test(name)) return jout({
      error: 'نام کاربری: ۳ تا ۳۲ حرف انگلیسی، عدد یا . _ -'
    }, 400);
    await kvSet(env, 'panel_user', {
      name
    });
    return jout({
      ok: true
    });
  }
  if (path === '/_my/api/kill' && method === _k(53)) {
    if (!admin) return jout({
      error: 'unauthorized'
    }, 401);
    const body = await readBody(req);
    const st = await getGodState(env);
    const users = await kvGet(env, 'panel_users', {
      users: []
    });
    if (body.action === 'on') {
      st.kill = {
        on: true,
        savedEnabled: {},
        at: Date.now()
      };
      let n = 0;
      (users.users || []).forEach(u => {
        st.kill.savedEnabled[u.name] = !!u.enabled;
        if (u.enabled) {
          u.enabled = false;
          n++;
        }
      });
      await kvSet(env, 'panel_users', users);
      await saveGodState(env, st);
      return jout({
        ok: true,
        disabled: n
      });
    } else if (body.action === 'off') {
      const saved = st.kill.savedEnabled || {};
      let n = 0;
      (users.users || []).forEach(u => {
        if (saved[u.name] !== undefined) {
          if (u.enabled !== saved[u.name]) {
            u.enabled = saved[u.name];
            n++;
          }
        }
      });
      await kvSet(env, 'panel_users', users);
      st.kill = {
        on: false,
        savedEnabled: {},
        at: 0
      };
      await saveGodState(env, st);
      return jout({
        ok: true,
        restored: n
      });
    }
    return jout({
      error: 'action نامعتبر'
    }, 400);
  }
  if (path === '/_my/api/maint' && method === _k(53)) {
    if (!admin) return jout({
      error: 'unauthorized'
    }, 401);
    const body = await readBody(req);
    const st = await getGodState(env);
    if (body.action === 'on') {
      st.maint = {
        on: true,
        text: (body.text || '').toString() || 'در حال تعمیر',
        at: Date.now()
      };
    } else if (body.action === 'off') {
      st.maint = {
        on: false,
        text: '',
        at: 0
      };
    } else return jout({
      error: 'action نامعتبر'
    }, 400);
    await saveGodState(env, st);
    return jout({
      ok: true,
      maint: st.maint
    });
  }
  if (path === '/_my/api/announce' && method === _k(53)) {
    if (!admin) return jout({
      error: 'unauthorized'
    }, 401);
    const body = await readBody(req);
    const st = await getGodState(env);
    if (body.action === 'on') {
      st.announce = {
        on: true,
        text: (body.text || '').toString(),
        at: Date.now()
      };
    } else if (body.action === 'off') {
      st.announce = {
        on: false,
        text: '',
        at: 0
      };
    } else return jout({
      error: 'action نامعتبر'
    }, 400);
    await saveGodState(env, st);
    return jout({
      ok: true,
      announce: st.announce
    });
  }
  if (path === '/_my/api/backup' && method === _k(53)) {
    if (!admin) return jout({ error: 'unauthorized' }, 401);
    const payload = await godBackupAll(env);
    let sent = false;
    try {
      const bst = await ce(env);
      if (bst && bst.tgBot && bst.tgBotAdmin) {
        const form = new FormData();
        form.append('chat_id', String(bst.tgBotAdmin));
        form.append('document', new Blob([payload], { type: _k(99) }), 'god-backup-' + Date.now() + '.json');
        const r = await fetch(_k(139) + bst.tgBot + '/sendDocument', { method: _k(53), body: form });
        sent = r.ok;
      }
    } catch (e) { sent = false; }
    return jout({ ok: true, data: payload, message: sent ? 'بکاپ کامل به تلگرام ارسال شد (' + payload.length + ' بایت)' : 'بکاپ کامل ساخته شد (' + payload.length + ' بایت)' });
  }
  if (path === '/_my/api/restore' && method === _k(53)) {
    if (!admin) return jout({ error: 'unauthorized' }, 401);
    const body = await readBody(req);
    const raw = (body.data || '').toString().trim();
    if (!raw) return jout({ error: 'محتوای بکاپ خالی است' }, 400);
    let dump;
    try { dump = JSON.parse(raw); } catch (e) { return jout({ error: 'فایل بکاپ JSON معتبر نیست' }, 400); }
    let kv = dump && dump.kv && typeof dump.kv === _k(104) ? dump.kv : null;
    if (!kv && dump && Array.isArray(dump.users)) kv = { panel_users: { users: dump.users }, god_state: dump.god_state || null };
    if (!kv || !kv.panel_users || !Array.isArray(kv.panel_users.users)) return jout({ error: 'ساختار بکاپ معتبر نیست (panel_users یافت نشد)' }, 400);
    if (!env.KV) return jout({ error: 'این عملیات نیازمند اتصال KV است' }, 400);
    const keys = ["panel_users", "panel_settings", "panel_user", "god_nodes", "god_node_stats", "god_day", _k(239), "god_state"];
    let n2 = 0;
    for (const k of keys) {
      if (kv[k] === undefined || kv[k] === null) continue;
      await kvSet(env, k, kv[k]);
      n2++;
    }
    if (kv.usages && typeof kv.usages === _k(104)) {
      for (const k2 of Object.keys(kv.usages)) {
        if (k2.indexOf(_k(59)) !== 0 || kv.usages[k2] === undefined || kv.usages[k2] === null) continue;
        await kvSet(env, k2, kv.usages[k2]);
        n2++;
      }
    }
    et = null; Rt = 0; yt = null; ge = 0;
    try { Ct.clear(); } catch (e) {}
    try { _nodesLiveMem.at = 0; _nodesLiveMem.data = null; _nodesLiveMem.kvAt = 0; _nodesLiveMem.inflight = null; } catch (e) {}
    let sync = null;
    try { sync = await nodesPush(env); } catch (e) {}
    return jout({ ok: true, restored: n2, sync: sync, message: 'بازیابی کامل شد — ' + v(n2) + ' کلید بازگردانده شد' });
  }
  if (path === '/_my/api/diag' && method === _k(53)) {
    if (!admin) return jout({
      error: 'unauthorized'
    }, 401);
    const body = await readBody(req);
    const sub = (body.sub || '').toString();
    let report = '🩺 تست لینک اشتراک\n';
    report += 'ورودی: ' + sub.slice(0, 80) + '\n\n';
    const m = sub.match(/token=([a-f0-9]+)/i) || sub.match(/^([a-f0-9]{16,})$/i);
    if (!m) {
      report += '❌ توکن اشتراک در ورودی پیدا نشد.';
      return jout({
        report
      });
    }
    const tok = m[1];
    const users = await kvGet(env, 'panel_users', {
      users: []
    });
    const u = (users.users || []).find(x => x.subToken === tok);
    if (!u) {
      report += '❌ کلاینت با این توکن پیدا نشد.';
      return jout({
        report
      });
    }
    report += '✅ کلاینت پیدا شد: ' + u.name + _k(122);
    report += 'وضعیت: ' + (u.enabled ? '🟢 فعال' : '🔴 غیرفعال') + _k(122);
    if (u.expiry) {
      const left = u.expiry - Date.now();
      report += 'انقضا: ' + (left > 0 ? Math.ceil(left / 86400000) + ' روز مانده' : 'منقضی شده') + _k(122);
    } else {
      report += 'انقضا: نامحدود\n';
    }
    if (u.quota) {
      const used = (u.used || 0) / u.quota * 100;
      report += 'مصرف: ' + used.toFixed(1) + '%\n';
    }
    report += '\n✅ همه چیز سالم است.';
    return jout({
      report
    });
  }
  return null;
}
(function () {
  const _origFetch = sn.fetch;
  if (typeof _origFetch !== 'function') return;
  // تنظیمات ثابت برند، کانال تلگرام و راه‌اندازی اولیه پیش‌فرض‌ها
  const CHANNEL_URL = 'https://t.me/godp_panel';
  const CONTACT_DEFAULT = 'pedy_hekmat';
  const CREDIT = 'ساخته شده توسط گاد';
  let _contact = CONTACT_DEFAULT;
  let _godInit = false;
  let _gate = '';
  let _nodeDay = '';
  // بازنویسی هاست و آمار زنده صفحه اشتراک برای کاربران روی نود
  function overlaySub(body, ct, o) {
    try {
      const r = o.rec;
      if (ct.indexOf(_k(61)) !== -1) {
        const j = JSON.parse(body);
        if (j && j.live && j.live[o.name]) {
          j.live[o.name].conns = r.conns;
          j.live[o.name].tunnels = r.tunnels || 0;
          if (r.maxConn) j.live[o.name].maxConn = r.maxConn;
        }
        return JSON.stringify(j);
      }
      if (ct.indexOf(_k(231)) !== -1) {
        const nm = JSON.stringify(o.name).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const rx = new RegExp(_k(35) + nm + '[^{}]*?"conns":)\\d+(,"tunnels":)\\d+(,"up":)\\d+(,"down":)\\d+');
        body = body.replace(rx, function (m, a, b, c, d) {
          return a + r.conns + b + r.tunnels + c + r.up + d + r.down;
        });
        return body;
      }
    } catch (e) {}
    return body;
  }
  function b64scrub(t, xf) {
    if (!xf) return null;
    const bin = atob(t.replace(/\s+/g, ''));
    const txt = new TextDecoder().decode(Uint8Array.from(bin, function (c) {
      return c.charCodeAt(0);
    }));
    if (!/^[a-z0-9+.-]+:\/\//i.test(txt)) return null;
    const ob = new TextEncoder().encode(xf(txt));
    let s = '';
    for (let i = 0; i < ob.length; i++) s += String.fromCharCode(ob[i]);
    return btoa(s);
  }
  function rewriteText(body, xf) {
    const t = body.trim();
    if (xf && t.length >= 16 && /^[A-Za-z0-9+/=\r\n]+$/.test(t)) {
      try {
        const r = b64scrub(t, xf);
        if (r) return r;
      } catch (e) {}
    }
    return xf ? xf(body) : body;
  }
  // جایگزینی اختیاری کانال عضویت اجباری ربات در صورت تنظیم متغیر محیطی GATE_CHANNEL
  const _realFetch = globalThis.fetch;
  globalThis.fetch = function (input, init) {
    try {
      const u = typeof input === _k(30) ? input : input && input.url || String(input);
      if (u.indexOf('api.telegram.org/') !== -1 && /\/getChatMember/.test(u)) {
        const raw = init && typeof init.body === _k(30) ? init.body : '';
        if (raw.indexOf('pedy_hekmat') !== -1) {
          if (_gate) {
            const o = JSON.parse(raw);
            o.chat_id = /^-?\d+$/.test(_gate) ? Number(_gate) : _gate;
            init = Object.assign({}, init, {
              body: JSON.stringify(o)
            });
          } else {
            return Promise.resolve(new Response(JSON.stringify({
              ok: true,
              result: {
                status: 'member',
                user: {
                  id: 0,
                  is_bot: false,
                  first_name: _k(48)
                }
              }
            }), {
              headers: {
                [_k(54)]: _k(99)
              }
            }));
          }
        }
      }
    } catch (e) {}
    return _realFetch.call(globalThis, input, init);
  };
  // مقداردهی اولیه تنظیمات و کاربر پیش‌فرض در اولین اجرا
  async function godEnsureDefaults(env) {
    const NODE = !!(env && env.NODE_SECRET);
    const hex = function (n) {
      return Array.from(crypto.getRandomValues(new Uint8Array(n))).map(function (x) {
        return x.toString(16).padStart(2, _k(21));
      }).join('');
    };
    if (_godInit) return;
    try {
      if (await env.KV.get('god_init')) {
        _godInit = true;
        return;
      }
      let st = await kvGet(env, 'panel_settings', null);
      if (!st) {
        const rnd = Array.from(crypto.getRandomValues(new Uint8Array(12))).map(function (x) {
          return x.toString(16).padStart(2, _k(21));
        }).join('');
        st = {
          v: 2,
          panelPass: NODE ? hex(16) : 'god',
          subToken: rnd,
          [_k(39)]: JSON.parse("[\"proxyip.nl.cmliussss.net\",\"178.62.206.22\",\"46.30.41.73\",\"185.130.224.105\",\"proxyip.cmliussss.net\",\"proxyip.sg.cmliussss.net\"]"),
          addresses: [],
          tlsPorts: [443, 2053, 2083, 2087, 2096, 8443, 2054, 2084],
          plainPorts: [80, 8080, 8880, 2052, 2082, 2086, 2095, 8081],
          telegram: CHANNEL_URL,
          pxSeed2: 0,
          tgBot: '',
          tgBotSecret: '',
          tgBotHookToken: '',
          tgBotUser: null,
          tgBotUrl: '',
          tgBotAdmin: 0,
          updatedAt: Date.now()
        };
        await kvSet(env, 'panel_settings', st);
      }
      await kvSet(env, 'panel_user', {
        name: NODE ? hex(8) : 'god'
      });
      await env.KV.put('god_init', _k(223));
      _godInit = true;
    } catch (e) {}
  }
  // صفحه لندینگ اصلی (/) و مسیریاب ورودی کل درخواست‌ها
  function rewriteHtml(body) {
    if (_contact && _contact !== CONTACT_DEFAULT) {
      body = body.split('https://t.me/' + CONTACT_DEFAULT).join('https://t.me/' + _contact).split(_k(194) + CONTACT_DEFAULT).join(_k(194) + _contact);
    }
    return body;
  }
  function godHomeHTML() {
    const logo = 'data:image/webp;base64,' + GOD_AVATAR;
    return "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><meta name=\"theme-color\" content=\"#090314\"><title>GOD</title><style>*{box-sizing:border-box;margin:0;padding:0}html,body{height:100%}body{min-height:100vh;display:flex;align-items:center;justify-content:center;overflow:hidden;background:radial-gradient(650px circle at 50% 38%,rgba(139,92,246,.26),transparent 62%),radial-gradient(900px circle at 18% 12%,rgba(88,28,135,.34),transparent 58%),radial-gradient(820px circle at 84% 88%,rgba(126,34,206,.25),transparent 58%),radial-gradient(420px circle at 50% 52%,rgba(212,175,55,.09),transparent 65%),#070210;font-family:system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;color:#f8f3ff;padding:24px;position:relative}body::before{content:\"\";position:fixed;inset:0;pointer-events:none;background-image:radial-gradient(rgba(255,255,255,.055) 1px,transparent 1px);background-size:32px 32px;mask-image:radial-gradient(circle at 50% 50%,#000 15%,transparent 75%);-webkit-mask-image:radial-gradient(circle at 50% 50%,#000 15%,transparent 75%)}.wrap{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;padding:48px 56px;border-radius:32px;background:linear-gradient(165deg,rgba(36,14,68,.55),rgba(13,5,28,.72));border:1px solid rgba(192,132,252,.2);box-shadow:0 30px 90px rgba(0,0,0,.72),0 0 80px rgba(126,34,206,.18),inset 0 1px 0 rgba(255,255,255,.08);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);animation:fadeUp .8s cubic-bezier(.16,1,.3,1) both}.emblem{position:relative;width:156px;height:156px;border-radius:50%;padding:4px;background:conic-gradient(from 180deg,#8a6d1c,#f6dc82,#d4af37,#fff4c2,#9e7a18,#d4af37,#8a6d1c);box-shadow:0 0 42px rgba(212,175,55,.28),0 0 75px rgba(147,51,234,.32),0 16px 36px rgba(0,0,0,.65)}.emblem::after{content:\"\";position:absolute;inset:-10px;border-radius:50%;border:1px solid rgba(212,175,55,.22);pointer-events:none;animation:pulse 4s ease-in-out infinite}.emblem img{width:100%;height:100%;display:block;border-radius:50%;object-fit:cover;background:#05020a}.title{font-size:clamp(2.4rem,6vw,3.3rem);font-weight:900;letter-spacing:.32em;padding-left:.32em;text-transform:uppercase;background:linear-gradient(135deg,#fff8db 0%,#f7df86 30%,#d4af37 62%,#9a7416 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 4px 22px rgba(212,175,55,.32))}.line{width:68px;height:2px;border-radius:2px;background:linear-gradient(90deg,transparent,#d4af37,#fff3b8,#d4af37,transparent);opacity:.85}@keyframes fadeUp{from{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:translateY(0) scale(1)}}@keyframes pulse{0%,100%{transform:scale(1);opacity:.45}50%{transform:scale(1.045);opacity:.85}}@media(max-width:480px){.wrap{padding:38px 34px;border-radius:26px}.emblem{width:132px;height:132px}}</style></head><body><main class=\"wrap\"><div class=\"emblem\"><img id=\"gl\" src=\"" + logo + '" alt="GOD"></div>' + '<h1 class="title">GOD</h1>' + '<div class="line"></div>' + '</main><script>try{var l=document.createElement("link");l.rel="icon";l.href=document.getElementById("gl").src;document.head.appendChild(l);}catch(e){}</script></body></html>';
  }
  sn.fetch = async function (req, env, ctx) {
    // حالت نود: زمانی که متغیر NODE_SECRET روی ورکر تنظیم شده باشد
    if (env && env.NODE_SECRET) {
      const nu = new URL(req.url);
      _coreFetch = _origFetch.bind(sn);
      env.KV = _godKvWrap(env.KV, env.D1, env._godD1Cfg);
      await godEnsureDefaults(env);
      if (nu.pathname.indexOf('/_my/api/node/') === 0) return handleNodeApi(req, env, nu, ctx);
      const day = new Date().toISOString().slice(0, 10);
      if (_nodeDay !== day) {
        _nodeDay = day;
        ctx.waitUntil(nodeLiveUsers(env, ctx).then(function (L) {
          return L.ok ? nodeDayBytes(env, L.live) : null;
        }).catch(function () {}));
      }
      if ((req.headers.get('Upgrade') || '').toLowerCase() === 'websocket') {
        await meterInit();
        const self = this;
        return meterRun(meterStore(req, env, ctx), function () {
          return _origFetch.call(self, req, env, ctx);
        });
      }
      return new Response('Not Found', {
        status: 404,
        headers: {
          [_k(54)]: _k(80)
        }
      });
    }
    env.KV = _godKvWrap(env.KV, env.D1, env._godD1Cfg);
    _gate = env && env.GATE_CHANNEL ? String(env.GATE_CHANNEL).trim() : '';
    if (env && env.SUPPORT_ID) _contact = String(env.SUPPORT_ID).replace(/^@/, '').trim() || CONTACT_DEFAULT;
    try {
      const url = new URL(req.url);
      const p = url.pathname;
      const isWs = (req.headers.get('Upgrade') || '').toLowerCase() === 'websocket';
      await godEnsureDefaults(env);
      if (!isWs && p === _k(140) && (req.method === 'GET' || req.method === 'HEAD')) {
        if (env && env.KV) ctx.waitUntil(env.KV.get('panel_users').then(function (v) {
          return v ? null : _origFetch.call(sn, new Request(new URL(_k(140), url.origin)), env, ctx);
        }).catch(function () {}));
        return new Response(req.method === 'HEAD' ? null : godHomeHTML(), {
          status: 200,
          headers: {
            [_k(54)]: _k(236),
            [_k(235)]: 'no-store'
          }
        });
      }
      if (!isWs && (p === '/mira' || p === '/mira/')) {
        req = new Request(new URL(_k(140) + url.search, url.origin), req);
      }
      if (p === '/api/login' && req.method === _k(53)) {
        let b = {};
        try {
          b = await req.clone().json();
        } catch (e) {}
        const u = await kvGet(env, 'panel_user', {
          name: 'god'
        });
        /* fix-13j: اگر user فرستاده نشده/خالی است، فقط چک رمز داخلی کافی است — چک user فقط برای user پرشدهٔ متفاوت */
        const _u13 = b && b.user !== undefined ? String(b.user).trim() : '';
        if (_u13 !== '' && _u13 !== String(u.name || '').trim()) return jout({
          error: 'نام کاربری یا رمز عبور اشتباه است'
        }, 401);
      }
      if (!isWs) await ipcLoad(env);
      if (p === '/_my/status' || p === '/_my/banner' || p === '/_my/tgbot' || p.indexOf('/_my/api/') === 0 || p.indexOf('/_my/view/') === 0) {
        const myRes = await handleMyRoute(req, env, ctx, _origFetch.bind(sn));
        if (myRes) return myRes;
      }
    } catch (e) {}
    let xf = null,
      newNode = '',
      newName = '',
      mutated = false,
      ovr = null,
      profWant = null,
      profName = '';
    try {
      const u2 = new URL(req.url),
        p2 = u2.pathname,
        m2 = req.method;
      if (p2 === '/sub' || p2.indexOf(_k(220)) === 0 || p2 === '/api/userlinks') {
        const d = await godNodes(env);
        if (d.nodes.length) {
          const users = (await kvGet(env, 'panel_users', {
            users: []
          })).users || [];
          let usr = null;
          if (p2 === '/api/userlinks') {
            const nm = u2.searchParams.get('name');
            usr = users.find(function (x) {
              return x.name === nm;
            });
          } else {
            const tk = u2.searchParams.get(_k(217)) || decodeURIComponent(p2.split(_k(140))[2] || '');
            usr = tk ? users.find(function (x) {
              return x.subToken === tk;
            }) : null;
          }
          const nd = usr && d.nodes.find(function (n) {
            return n.id === d.assign[usr.uuid];
          });
          if (nd) {
            if (p2 !== '/api/userlinks') {
              const rec = await nodePullUser(env, nd, usr).catch(function () {
                return null;
              });
              if (rec) ovr = {
                name: usr.name,
                rec: rec
              };
            }
            const froms = [u2.hostname];
            const pu = String(env && env.PUBLIC_URL || '').replace(/^https?:\/\//i, '').replace(/[\/?#].*$/, '').toLowerCase();
            if (pu && froms.indexOf(pu) === -1) froms.push(pu);
            const rx = new RegExp('(?:' + froms.map(function (h) {
              return h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            }).join('|') + ')(?!\\/sub)', 'gi');
            xf = function (s) {
              return s.replace(rx, nd.domain || nd.host);
            };
          }
        }
      }
      if (p2 === '/sub' || p2.indexOf(_k(220)) === 0 || p2 === '/api/userlinks') {
        const fx = profileXf(await godProfile(env));
        if (fx) {
          const hx = xf;
          xf = hx ? function (s) {
            return fx(hx(s));
          } : fx;
        }
      }
      if (m2 !== 'GET' && m2 !== 'HEAD' && (p2 === '/api/users' || p2.indexOf('/api/users/') === 0)) {
        mutated = true;
        if (m2 === _k(53) && p2 === '/api/users') {
          try {
            const b = await req.clone().json();
            newNode = String(b.node || '');
            newName = String(b.name || '');
          } catch (e) {}
        }
        try {
          const b = await req.clone().json();
          if (typeof b.frag === _k(114)) {
            profWant = b.frag;
            profName = String(b.name || '') || (m2 === _k(79) ? decodeURIComponent(p2.split(_k(140))[3] || '') : '');
            if (m2 === _k(79) && !b.name) profName = decodeURIComponent(p2.split(_k(140))[3] || '');
          }
        } catch (e) {}
      }
    } catch (e) {}
    const res = await _origFetch.call(this, req, env, ctx);
    if (req.method === 'GET' && new URL(req.url).pathname === '/api/users' && res.status === 200) {
      try {
        const d = await godNodes(env);
        if (d.nodes.length) {
          const stats = await nodesPullLive(env, ctx);
          const j = await res.clone().json();
          let tUp = 0,
            tDown = 0;
          (j.users || []).forEach(function (u) {
            const nid = d.assign[u.uuid];
            const lv = nid && stats[nid] && stats[nid].live && stats[nid].live[u.uuid];
            if (lv) {
              u.conns = lv.conns || 0;
              u.tunnels = lv.tunnels || 0;
              if (lv.up != null) {
                u.up = lv.up;
                u.down = lv.down;
                u.total = lv.up + lv.down;
                u.pct = u.quota ? Math.min(100, Math.round(u.total / u.quota * 100)) : 0;
              }
            }
            tUp += u.up || 0;
            tDown += u.down || 0;
          });
          if (j.totals) {
            j.totals.up = tUp;
            j.totals.down = tDown;
          }
          const nh = new Headers(res.headers);
          nh.delete('content-length');
          return new Response(JSON.stringify(j), {
            status: 200,
            headers: nh
          });
        }
      } catch (e) {}
    }
    if (profWant !== null && res.status < 300) {
      try {
        const us = (await kvGet(env, 'panel_users', {
          users: []
        })).users || [];
        const fu = us.find(function (x) {
          return x.name === profName;
        });
        if (fu) {
          const g = await godProfile(env);
          const id = String(fu.uuid).toLowerCase();
          if (profWant) g.users[id] = true;else delete g.users[id];
          await kvSet(env, _k(239), {
            cfg: g.cfg,
            users: g.users
          });
        }
      } catch (e) {}
    }
    if (mutated && res.status < 300) {
      try {
        const d = await godNodes(env);
        if (d.nodes.length) {
          if (newNode && newName && d.nodes.some(function (n) {
            return n.id === newNode;
          })) {
            const usr = ((await kvGet(env, 'panel_users', {
              users: []
            })).users || []).find(function (x) {
              return x.name === newName;
            });
            if (usr) {
              d.assign[usr.uuid] = newNode;
              await kvSet(env, 'god_nodes', d);
            }
          }
          ctx.waitUntil(nodesPush(env).catch(function () {}));
        }
      } catch (e) {}
    }
    try {
      if (res.status === 101 || res.webSocket) return res;
      const ct = (res.headers.get(_k(54)) || '').toLowerCase();
      const textual = ct.indexOf('text/') === 0 || ct.indexOf(_k(61)) !== -1 || ct.indexOf('xml') !== -1 || ct.indexOf('yaml') !== -1;
      if (!textual || ct.indexOf('event-stream') !== -1) return res;
      let body = await res.clone().text();
      body = ct.indexOf(_k(231)) !== -1 ? rewriteHtml(xf ? xf(body) : body) : rewriteText(body, xf);
      if (ovr) body = overlaySub(body, ct, ovr);
      const nh = new Headers();
      res.headers.forEach(function (v, k) {
        if (k !== 'content-length' && k !== 'set-cookie') nh.set(k, v);
      });
      if (typeof res.headers.getSetCookie === 'function') res.headers.getSetCookie().forEach(function (c) {
        nh.append('set-cookie', c);
      });else {
        const sc = res.headers.get('set-cookie');
        if (sc) nh.set('set-cookie', sc);
      }
      if (ct.indexOf(_k(231)) !== -1) nh.set(_k(54), _k(236));
      return new Response(body, {
        status: res.status,
        statusText: res.statusText,
        headers: nh
      });
    } catch (e) {}
    return res;
  };
})();
export { sn as default };
// ==================== شمارنده سراسری متصلین و مصرف (Durable Object) ====================
export class LiveCounter {
  constructor(state, env) {
    this.state = state;
    this.env = env;
    this.tokens = new Map();
  }
  janitor() {
    const now = Date.now();
    for (const [k, v] of this.tokens) {
      if (v.exp <= now) this.tokens.delete(k);
    }
  }
  countPeopleEntries(entries) {
    const v4 = new Set(),
      v6 = new Set(),
      asnV4 = new Map(),
      asnV6 = new Map(),
      plain = new Set();
    for (const e of entries) {
      const ip = e.ip || '';
      const asn = e.asn || '';
      if (ip.indexOf(_k(107)) === 0) {
        v4.add(ip);
        if (asn) {
          let s = asnV4.get(asn);
          if (!s) {
            s = new Set();
            asnV4.set(asn, s);
          }
          s.add(ip);
        }
      } else if (ip.indexOf(_k(108)) === 0) {
        v6.add(ip);
        if (asn) {
          let s = asnV6.get(asn);
          if (!s) {
            s = new Set();
            asnV6.set(asn, s);
          }
          s.add(ip);
        }
      } else if (ip) {
        plain.add(ip);
      }
    }
    let dualOverlap = 0;
    for (const [asn, s4] of asnV4) {
      const s6 = asnV6.get(asn);
      if (s6) dualOverlap += Math.min(s4.size, s6.size);
    }
    const total = v4.size + v6.size - dualOverlap + plain.size;
    return entries.length > 0 ? Math.max(1, total) : 0;
  }
  entriesOf(uuid) {
    const arr = [];
    for (const v of this.tokens.values()) {
      if (v.uuid === uuid) arr.push(v);
    }
    return arr;
  }
  hasIp(uuid, ip) {
    if (!ip) return false;
    for (const v of this.tokens.values()) {
      if (v.uuid === uuid && v.ip === ip) return true;
    }
    return false;
  }
  people(uuid) {
    return this.countPeopleEntries(this.entriesOf(uuid));
  }
  count(uuid) {
    let n = 0;
    for (const v of this.tokens.values()) {
      if (v.uuid === uuid) n++;
    }
    return n;
  }
  async useOp(op, url, uuid, rj) {
    if (!this.useD) {
      this.useD = (await this.state.storage.get('use')) || {};
      this.useAct = new Map();
    }
    const now = Date.now(),
      q = url.searchParams;
    if (op === '/use/add') {
      if (!uuid) return rj({
        ok: false
      }, 400);
      let r = this.useD[uuid];
      if (!r) {
        r = this.useD[uuid] = {
          up: 0,
          down: 0,
          pu: +q.get('pu') || 0,
          pd: +q.get('pd') || 0
        };
      }
      const du = Math.max(0, +q.get('up') || 0);
      const dd = Math.max(0, +q.get('down') || 0);
      r.up += du;
      r.down += dd;
      let a = this.useAct.get(uuid);
      if (!a) {
        a = new Map();
        this.useAct.set(uuid, a);
      }
      const c = q.get('c') || '';
      const ip = (q.get('ip') || '').slice(0, 64);
      const asn = (q.get('asn') || '').slice(0, 24);
      if (q.get('end') === _k(223)) {
        a.delete(c);
      } else if (c) {
        const prev = a.get(c);
        a.set(c, {
          t: now,
          ip: ip || prev && prev.ip || c,
          asn: asn || prev && prev.asn || ''
        });
      }
      if (du > 0 || dd > 0 || q.get('end') === _k(223)) {
        await this.state.storage.put('use', this.useD);
      }
      return rj({
        ok: true
      });
    }
    if (op === '/use/all') {
      const out = {};
      for (const k of Object.keys(this.useD)) {
        const r = this.useD[k];
        const actEntries = [];
        const a = this.useAct.get(k);
        if (a) {
          for (const [c, info] of a) {
            const tVal = typeof info === 'number' ? info : info.t;
            if (now - tVal > 65000) a.delete(c);else actEntries.push(typeof info === 'number' ? {
              ip: c,
              asn: ''
            } : info);
          }
        }
        out[k] = {
          up: r.up + r.pu,
          down: r.down + r.pd,
          act: actEntries.length,
          people: this.countPeopleEntries(actEntries)
        };
      }
      return rj({
        ok: true,
        use: out
      });
    }
    if (op === '/use/reset') {
      if (uuid) {
        delete this.useD[uuid];
        this.useAct.delete(uuid);
      } else {
        this.useD = {};
        this.useAct.clear();
      }
      await this.state.storage.put('use', this.useD);
      return rj({
        ok: true
      });
    }
    return rj({
      ok: false
    }, 404);
  }
  async fetch(req) {
    let url;
    try {
      url = new URL(req.url);
    } catch (e) {
      return new Response('{"error":"bad request"}', {
        status: 400,
        headers: {
          [_k(54)]: _k(99)
        }
      });
    }
    const op = url.pathname;
    const uuid = (url.searchParams.get('uuid') || '').slice(0, 80);
    const ip = (url.searchParams.get('ip') || '').slice(0, 64);
    const asn = (url.searchParams.get('asn') || '').slice(0, 24);
    const rj = function (o, s) {
      return new Response(JSON.stringify(o), {
        status: s || 200,
        headers: {
          [_k(54)]: _k(99)
        }
      });
    };
    if (op === '/acquire') {
      const max = Math.max(1, Math.min(50, +url.searchParams.get('max') || 10));
      const tmax = Math.max(30, Math.min(200, +url.searchParams.get('tmax') || 40));
      this.janitor();
      const curTunnels = this.count(uuid);
      const curPeople = this.people(uuid);
      if (curTunnels >= tmax || ip && !this.hasIp(uuid, ip) && curPeople >= max) {
        return rj({
          ok: false,
          count: curTunnels,
          people: curPeople
        });
      }
      const tok = uuid.slice(0, 8) + _k(17) + Date.now().toString(36) + _k(17) + Math.random().toString(36).slice(2, 10);
      this.tokens.set(tok, {
        uuid: uuid,
        ip: ip || tok,
        asn: asn,
        exp: Date.now() + 65000
      });
      return rj({
        ok: true,
        token: tok,
        count: curTunnels + 1,
        people: this.people(uuid)
      });
    }
    if (op === '/touch') {
      const tok = url.searchParams.get(_k(217)) || '';
      const t = this.tokens.get(tok);
      if (t) {
        t.exp = Date.now() + 65000;
        if (ip) t.ip = ip;
        if (asn) t.asn = asn;
      }
      return rj({
        ok: true,
        live: !!t
      });
    }
    if (op === '/release') {
      this.tokens.delete(url.searchParams.get(_k(217)) || '');
      return rj({
        ok: true
      });
    }
    if (op.indexOf('/use/') === 0) return await this.useOp(op, url, uuid, rj);
    if (op === '/snapshot') {
      this.janitor();
      const c = {},
        byU = new Map();
      for (const v of this.tokens.values()) {
        c[v.uuid] = (c[v.uuid] || 0) + 1;
        let arr = byU.get(v.uuid);
        if (!arr) {
          arr = [];
          byU.set(v.uuid, arr);
        }
        arr.push(v);
      }
      const p = {};
      for (const [u, arr] of byU) p[u] = this.countPeopleEntries(arr);
      return rj({
        c: c,
        p: p
      });
    }
    if (op === '/reset') {
      if (uuid) {
        for (const [k, v] of this.tokens) {
          if (v.uuid === uuid) this.tokens.delete(k);
        }
      } else {
        this.tokens.clear();
      }
      return rj({
        ok: true
      });
    }
    return rj({
      error: _k(221)
    }, 404);
  }
}