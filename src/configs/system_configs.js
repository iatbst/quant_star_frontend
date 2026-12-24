import { getProductDatas } from "@/api/product"

// Master的Host地址
const masterHost = 'http://ec2-57-182-84-104.ap-northeast-1.compute.amazonaws.com:8000/api'

const tbBinanceHosts = [
    'http://ec2-18-182-169-126.ap-northeast-1.compute.amazonaws.com:8000/api'
]
const tbOkexHosts = [
    'http://ec2-13-159-51-218.ap-northeast-1.compute.amazonaws.com:8000/api'
]
const tbBybitHosts = [
    'http://ec2-13-115-8-25.ap-northeast-1.compute.amazonaws.com:8000/api'
]
const tbBitgetHosts = [
    'http://ec2-57-181-65-92.ap-northeast-1.compute.amazonaws.com:8000/api'
]
const tbGateHosts = [
    'http://ec2-13-196-246-228.ap-northeast-1.compute.amazonaws.com:8000/api'
]

const rsiBinanceHosts = [
    'http://ec2-35-75-77-201.ap-northeast-1.compute.amazonaws.com:8000/api'
]
const rsiOkexHosts = [
    'http://ec2-3-114-103-191.ap-northeast-1.compute.amazonaws.com:8000/api'
]
const rsiBybitHosts = [
    'http://ec2-13-193-156-100.ap-northeast-1.compute.amazonaws.com:8000/api'
]
const rsiGateHosts = [
    'http://ec2-52-198-20-113.ap-northeast-1.compute.amazonaws.com:8000/api'
]

const inBinanceHosts = [
    'http://ec2-18-182-239-55.ap-northeast-1.compute.amazonaws.com:8000/api'
]
const inOkexHosts = [
    'http://ec2-18-176-89-28.ap-northeast-1.compute.amazonaws.com:8000/api'
]
const inBybitHosts = [
    'http://ec2-13-158-164-142.ap-northeast-1.compute.amazonaws.com:8000/api'
]

const prmBinanceHosts = [
    'http://ec2-3-115-251-247.ap-northeast-1.compute.amazonaws.com:8000/api'
]
const prmOkexHosts = [
    'http://ec2-3-113-65-199.ap-northeast-1.compute.amazonaws.com:8000/api'
]
const prmBybitHosts = [
    'http://ec2-13-159-3-197.ap-northeast-1.compute.amazonaws.com:8000/api'
]
const prmGateHosts = [
    'http://ec2-43-206-67-81.ap-northeast-1.compute.amazonaws.com:8000/api'
]

const dadBinanceHosts = [
    'http://ec2-52-68-195-72.ap-northeast-1.compute.amazonaws.com:8000/api',
]

const dadOkexHosts = [
    'http://ec2-54-250-135-39.ap-northeast-1.compute.amazonaws.com:8000/api',
]

const dadBybitHosts = [
    'http://ec2-18-180-133-192.ap-northeast-1.compute.amazonaws.com:8000/api',
]

const tbTradfiBinanceHosts = [
    'http://ec2-13-115-133-22.ap-northeast-1.compute.amazonaws.com:8000/api',
]

const tbTradfiOkexHosts = [
    'http://ec2-13-196-30-121.ap-northeast-1.compute.amazonaws.com:8000/api',
]

const tbTradfiBybitHosts = [
    'http://ec2-18-176-240-173.ap-northeast-1.compute.amazonaws.com:8000/api',
]

const tbTradfiBitgetHosts = [
    'http://ec2-57-182-60-43.ap-northeast-1.compute.amazonaws.com:8000/api',
]

const tbTradfiGateHosts = [
    'http://ec2-35-72-96-111.ap-northeast-1.compute.amazonaws.com:8000/api',
]

const tbTradfiHosts = [
    'http://ec2-13-115-133-22.ap-northeast-1.compute.amazonaws.com:8000/api',    // binance_tb_tradfi_1
    'http://ec2-13-196-30-121.ap-northeast-1.compute.amazonaws.com:8000/api',    // okex_tb_tradfi_1
    'http://ec2-18-176-240-173.ap-northeast-1.compute.amazonaws.com:8000/api',   // bybit_tb_tradfi_1
    'http://ec2-57-182-60-43.ap-northeast-1.compute.amazonaws.com:8000/api',     // bitget_tb_tradfi_1
    'http://ec2-35-72-96-111.ap-northeast-1.compute.amazonaws.com:8000/api',     // gate_tb_tradfi_1
]

var production_hosts = [
    // 东京: Binance
    'http://ec2-18-182-169-126.ap-northeast-1.compute.amazonaws.com:8000/api',   // binance_tb_1
    'http://ec2-13-115-133-22.ap-northeast-1.compute.amazonaws.com:8000/api',    // binance_tb_tradfi_1
    'http://ec2-18-182-239-55.ap-northeast-1.compute.amazonaws.com:8000/api',   // binance_in_1
    'http://ec2-3-115-251-247.ap-northeast-1.compute.amazonaws.com:8000/api',  // binance_prm_1
    'http://ec2-35-75-77-201.ap-northeast-1.compute.amazonaws.com:8000/api',   // binance_rsi_1
    'http://ec2-52-68-195-72.ap-northeast-1.compute.amazonaws.com:8000/api',    // binance_dad_1

    // 东京: Okex
    'http://ec2-13-159-51-218.ap-northeast-1.compute.amazonaws.com:8000/api',       // okex_tb_1
    'http://ec2-13-196-30-121.ap-northeast-1.compute.amazonaws.com:8000/api',       // okex_tb_tradfi_1
    'http://ec2-18-176-89-28.ap-northeast-1.compute.amazonaws.com:8000/api',        // okex_in_1
    'http://ec2-3-113-65-199.ap-northeast-1.compute.amazonaws.com:8000/api',         // okex_prm_1
    'http://ec2-3-114-103-191.ap-northeast-1.compute.amazonaws.com:8000/api',       // okex_rsi_1
    'http://ec2-54-250-135-39.ap-northeast-1.compute.amazonaws.com:8000/api',        // okex_dad_1

    // 东京: Bybit
    'http://ec2-13-115-8-25.ap-northeast-1.compute.amazonaws.com:8000/api',  // bybit_tb_1
    'http://ec2-18-176-240-173.ap-northeast-1.compute.amazonaws.com:8000/api',  // bybit_tb_tradfi_1
    'http://ec2-13-158-164-142.ap-northeast-1.compute.amazonaws.com:8000/api',   // bybit_in_1
    'http://ec2-13-159-3-197.ap-northeast-1.compute.amazonaws.com:8000/api',   // bybit_prm_1
    'http://ec2-13-193-156-100.ap-northeast-1.compute.amazonaws.com:8000/api',   // bybit_rsi_1
    'http://ec2-18-180-133-192.ap-northeast-1.compute.amazonaws.com:8000/api',    // bybit_dad_1

    // 东京: Bitget
    'http://ec2-57-181-65-92.ap-northeast-1.compute.amazonaws.com:8000/api',    // bitget_tb_1
    'http://ec2-57-182-60-43.ap-northeast-1.compute.amazonaws.com:8000/api',    // bitget_tb_tradfi_1

    // 东京: Gate
    'http://ec2-13-196-246-228.ap-northeast-1.compute.amazonaws.com:8000/api',  // gate_tb_1
    'http://ec2-35-72-96-111.ap-northeast-1.compute.amazonaws.com:8000/api',    // gate_tb_tradfi_1
    'http://ec2-43-206-67-81.ap-northeast-1.compute.amazonaws.com:8000/api',    // gate_prm_1
    'http://ec2-52-198-20-113.ap-northeast-1.compute.amazonaws.com:8000/api',   // gate_rsi_1
]

var development_hosts = [
    // 开发/测试
    'http://ec2-54-95-163-25.ap-northeast-1.compute.amazonaws.com:8000/api',  // test1
    // 'http://ec2-18-166-30-4.ap-east-1.compute.amazonaws.com:8000/api',  // test2
    // 'http://ec2-18-162-112-22.ap-east-1.compute.amazonaws.com:8000/api', // test3
    // 'http://ec2-43-198-86-129.ap-east-1.compute.amazonaws.com:8000/api', // test4
    // 'http://ec2-16-163-142-19.ap-east-1.compute.amazonaws.com:8000/api', // test5
    // 'http://ec2-43-198-81-10.ap-east-1.compute.amazonaws.com:8000/api'  // test6
]

// 当前投资组合的Hosts地址
if (process.env.NODE_ENV === 'development'){
    // 开发环境
    var hostList = production_hosts
} else {
    // 线上环境
    var hostList = production_hosts
}
// alert(JSON.stringify(process.env))

const pfoHosts = hostList

// Backtest Host地址(运行回测的Host)
// const backtestHost = 'http://localhost:8000/api'
const backtestHost = 'http://ec2-52-195-236-169.ap-northeast-1.compute.amazonaws.com:8000/api'

// 常用exchanges
const exchanges = [
    'binance',
    'okex',
    'bybit',
    'bitget',
    'gate'
    //'huobi'
]

// 当前投资组合的别名(product)
const pfoAlias = [
    'binance',
    'huobi',
    'okex',
    'ftx',
    'altbtc'
]

// 当前子账户(subaccount)对应pfo的别名(product)
const subacctPfoAlias = [
    'binance',
    'huobi',
    'okex',
    'ftx',
    'altbtc'
]

// 策略名称和缩写的映射
const strategies = [
    'trendline-break',
    'rsi-mini',
    'id-nr',
    'pivot-reversal-mini',
    'dc-atr-divergence',
    'trendline-break-tradfi-stock',
    'trendline-break-tradfi-future'
]

const activeStrategyIDs = [
    'trendline_break_1',
    'trendline_break_2',
    'trendline_break_3',
    'trendline_break_4',
    'trendline_break_5',
    'trendline_break_6',
    'rsi_mini',
    'id_nr',
    'pivot_reversal_mini',
    'dc_atr_divergence',
    'trendline_break_tradfi_stock',
    'trendline_break_tradfi_future'
]

// 部分策略不展示子策略(只显示合并结果)
const mergeStrategyIDs = [
    'rsi_mini',
    'id_nr',
    'pivot_reversal_mini',
    'dc_atr_divergence',
    'trendline_break_tradfi_stock',
    'trendline_break_tradfi_future',
]

const strategyAlias = {
    'trendline-break': 'TC',
    'trendline_break': 'TC',
    'tb': 'TC',

    'plunge-back': 'PB',
    'plunge_back': 'PB',
    'pb': 'PB',

    'rsi-mini': 'RS',
    'rsi_mini': 'RS',
    'rsi': 'RS',

    'id-nr': 'IN',
    'id_nr': 'IN',
    'in': 'IN',

    'pivot-reversal-mini': 'PM',
    'pivot_reversal_mini': 'PM',
    'prm': 'PM',

    'dc-atr-divergence': 'AD',
    'dc_atr_divergence': 'AD',
    'dad': 'AD',

    'trendline_break_tradfi_stock': 'TS',
    'trendline-break-tradfi-stock': 'TS',
    'trendline_break_tradfi_future': 'TF',
    'trendline-break-tradfi-future': 'TF',

    'trendline_break_tradfi': 'TS/TF',
    'trendline-break-tradfi': 'TS/TF',
}



// Trade错误代码(和后端的TRADE_FLAG_CODES保持一致)
const tradeFlagCodes = {
    '0': '正常.',

    '101': '交易没有建立任何头寸.',
    '102': '交易被过滤, 不应该有任何订单.',

    '201': '交易方向仓位值不一致.',

    '301': '交易已结束, 仍有仓位.',
    '302': '入场和离场执行头寸不一致.',

    '401': '未获取到回测的当前交易.',
    '402': '没有从回测的当前交易中找到对应交易.',
    '403': '回测交易的对应属性不一致.',

    '501': '订单被交易所取消.'
}
const tradeFinalErrors = {
    '101': '账户保证金不足,无法开仓.',
    '102': '平台标的杠杆率限制,无法开仓.',
    '103': '信号延迟太大,未能及时开仓',
    '104': '开仓订单被交易所取消,详情参考补充说明.',
    '105': '平台标的风控限制,无法开仓.',
    '106': '程序被系统kill,无法开仓',

    '201': '账户保证金不足,无法关仓.',
    '202': '平台标的杠杆率限制,无法关仓.',
    '203': '同时发送离场订单,仓位更新不及时导致过量离场.',
    '204': '关仓订单被交易所取消,详情参考补充说明.',
    '205': '程序被系统kill,无法关仓',

    '301': '未知BUG,详情参考补充说明.'
}

// 当前投资组合的初始资金
const pfoInitUSD = {
    binance: 1436000,
    huobi: 874000,
    okex: 641000,
    ftx: 673000,
    altbtc: 400000,
}
const totalInitUSD = 3127000
const initFundUSD = 1000000     // 基金初始本金

// SP错误类型: 如果是常见错误, 有固定分类, 否则为其他
const spErrorTypes = [
    '杠杆借贷额度限制',
    '合约持仓额度限制',
    '其他'
]

// 当前风险系数
const riskRatio = 0.48

// Crypto父pfo的名称
const cryptoParentPfo = 'crypto_pfo'

// 展示顺序
const pfoSortWeights = {
    crypto_cta_pr_binance: 1,
    crypto_cta_pr_huobi: 2,
    crypto_cta_pr_okex: 3,
    crypto_cta_pr_ftx: 4,
    crypto_cta_pr_altbtc: 5,
}
const pfoAliasSortWeights = {
    binance: 1,
    huobi: 2,
    okex: 3,
    ftx: 4,
    altbtc: 5,
}
const tbBinanceSortWeights = {
    btc: 3,
    eth: 2,
    sol: 1,
    ordi: 1,
    avax: 1,
    xrp: 1,
    doge: 1,
    '1000sats': 1,
    gas: 1,
    link: 1
}
const tbOkexSortWeights = {
    btc: 3,
    eth: 2,  
    ltc: 1,
    xrp: 1,
    etc: 1,
    ada: 1,
    bnb: 1,
    sol: 1,
    doge: 1,
    matic: 1  
}

// 不同Asset的Round Level
const assetRoundLevel = {
    USDT: 0,
    BTC: 3,
    ETH: 2,
    LTC: 2,
    ETC: 2,
    XRP: 0,
    BCH: 3,
    BSV: 3,
    TRX: 0,
    EOS: 2,
    ADA: 0,
    DOT: 1,
    FIL: 1,
    UNI: 1,
    DOGE: 0,
    LINK: 1,
    SUSHI: 1,
    BNB: 2,
    CHZ: 0,
    MATIC: 0,
    VET: 0,
    XLM: 0,
    THETA: 1,
    SOL: 2,
}

// USD 稳定币
const usdStableCoins = [
    'USDT',
    'USD',
    'USDC',
    'TUSD',
    'PAX',
    'HUSD',
    'BUSD',
    'DAI',
]

export default {
    masterHost,
    pfoHosts,
    tbBinanceHosts,
    tbOkexHosts,
    tbBybitHosts,
    tbBitgetHosts,
    tbGateHosts,
    tbTradfiBinanceHosts,
    tbTradfiOkexHosts,
    tbTradfiBybitHosts,
    tbTradfiBitgetHosts,
    tbTradfiGateHosts,
    rsiOkexHosts,
    rsiBybitHosts,
    rsiBinanceHosts,
    rsiGateHosts,
    inOkexHosts,
    inBybitHosts,
    inBinanceHosts,
    prmOkexHosts,
    prmBybitHosts,
    prmBinanceHosts,
    prmGateHosts,
    dadOkexHosts,
    dadBybitHosts,
    dadBinanceHosts,  
    tbTradfiHosts,  
    pfoAlias,
    backtestHost,
    cryptoParentPfo,
    assetRoundLevel,
    usdStableCoins,
    pfoInitUSD,
    totalInitUSD,
    initFundUSD,
    pfoSortWeights,
    pfoAliasSortWeights,
    tbBinanceSortWeights,
    tbOkexSortWeights,
    riskRatio,
    subacctPfoAlias,
    spErrorTypes,
    strategyAlias,
    exchanges,
    strategies,
    tradeFinalErrors,
    tradeFlagCodes,
    activeStrategyIDs,
    mergeStrategyIDs
}












