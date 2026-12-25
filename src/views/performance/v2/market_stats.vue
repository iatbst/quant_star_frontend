<template>
    <div class="app-container" style="background-color: lightgray">
        <!-- 总体指标 -->
        <el-row :gutter="0" type="flex"  style="background-color: white; margin-top: 20px">
            <div style="margin-left: 20px; margin-right: 20px; margin-top: 20px; margin-bottom: 20px; width: 100%">
                <h4 align="center">
                    市场波动
                </h4>              
                <!-- 总体指标1 -->
                <el-col :span="17" align="center">
                    <el-table
                    :data="statsData1"
                    :header-cell-style="{ background: '#f2f2f2' }"
                    v-loading="!(reportBtcStatsAvailable && reportSymbolstatsAvailable)"
                    style="width: 100%;">
                        <el-table-column label="" min-width="10%" align="center">
                            <template slot-scope="scope">
                                {{ scope.row.rowName }}
                            </template>
                        </el-table-column>

                        <el-table-column label="ATR(BTC)" min-width="10%" align="center">
                            <template slot-scope="scope">
                                {{ scope.row.atrBtc.toFixed(3) }}
                            </template>
                        </el-table-column>
        
                        <el-table-column label="ATR(24币)" min-width="10%" align="center">
                            <template slot-scope="scope">
                                {{ scope.row.atrSymbols.toFixed(3) }}
                            </template>
                        </el-table-column>

                        <el-table-column label="ATR标准差(BTC)" min-width="10%" align="center">
                            <template slot-scope="scope">
                                {{ scope.row.atrStdevBtc.toFixed(3) }}
                            </template>
                        </el-table-column>
        
                        <el-table-column label="ATR标准差(24币)" min-width="10%" align="center">
                            <template slot-scope="scope">
                                {{ scope.row.atrStdevSymbols.toFixed(3) }}
                            </template>
                        </el-table-column>

                        <el-table-column label="上涨惯性(BTC)" min-width="10%" align="center">
                            <template slot-scope="scope">
                                {{ scope.row.upTrendBtc.toFixed(3) }}
                            </template>
                        </el-table-column>
        
                        <el-table-column label="上涨惯性(24币)" min-width="10%" align="center">
                            <template slot-scope="scope">
                                {{ scope.row.upTrendSymbols.toFixed(3) }}
                            </template>
                        </el-table-column>

                        <el-table-column label="下跌惯性(BTC)" min-width="10%" align="center">
                            <template slot-scope="scope">
                                {{ scope.row.downTrendBtc.toFixed(3) }}
                            </template>
                        </el-table-column>
        
                        <el-table-column label="下跌惯性(24币)" min-width="10%" align="center">
                            <template slot-scope="scope">
                                {{ scope.row.downTrendSymbols.toFixed(3) }}
                            </template>
                        </el-table-column>
                    </el-table>
                </el-col>

                <!-- 总体指标2 -->
                <el-col :span="6" align="center" :offset="1">
                    <el-table
                    :data="statsData2"
                    :header-cell-style="{ background: '#f2f2f2' }"
                    v-loading="!(reportBtcStatsAvailable && reportSymbolstatsAvailable)"
                    style="width: 100%">
                        <el-table-column label="" min-width="10%" align="center">
                            <template slot-scope="scope">
                                {{ scope.row.rowName }}
                            </template>
                        </el-table-column>

                        <el-table-column label="ATR极值比率(BTC)" min-width="10%" align="center">
                            <template slot-scope="scope">
                                {{ scope.row.atrTopRatioBtc.toFixed(3) }}
                            </template>
                        </el-table-column>
        
                        <el-table-column label="ATR极值比率(24币)" min-width="10%" align="center">
                            <template slot-scope="scope">
                                {{ scope.row.atrTopRatioSymbols.toFixed(3) }}
                            </template>
                        </el-table-column>
                    </el-table>
                </el-col>
            </div>
        </el-row>
        <div align="left">
            <span style="font-size: 12px;">
                数据更新时间: {{ statsUpdateTs | epochToTimestamp }}
            </span>
        </div>
    </div>
</template>

<script>
import config from '@/configs/system_configs'
import {toThousands} from '@/utils/general'
import { getBacktestReportById, getBacktestReportByName } from '@/api/backtest_report'
import moment from 'moment'
import { offset } from 'highcharts'

export default {
    filters: {
        epochToTimestamp(ts) {
        if (ts) {
            const stillUtc = moment.utc(ts*1000).toDate()
            return moment(stillUtc)
            .local()
            .format('YYYY-MM-DD HH:mm:ss')
        } else {
            return '--'
        }
        return ts.replace('T', ' ').slice(0, 19)
        },
    },

    data() {
        return {
            reportBtcStatsAvailable: false,
            reportSymbolstatsAvailable: false,
            reportAllPerfAvailable: false,

            // 总体指标1
            statsData1: [
                {
                    rowName: '滚动90日',
                    atrBtc: null,
                    atrSymbols: null,
                    atrStdevBtc: null,
                    atrStdevSymbols: null,
                    upTrendBtc: null,
                    upTrendSymbols: null,
                    downTrendBtc: null,
                    downTrendSymbols: null,
                },
                {
                    rowName: '2021年至今',
                    atrBtc: null,
                    atrSymbols: null,
                    atrStdevBtc: null,
                    atrStdevSymbols: null,
                    upTrendBtc: null,
                    upTrendSymbols: null,
                    downTrendBtc: null,
                    downTrendSymbols: null,
                }
            ],

            // 总体指标2
            statsData2: [
                 {
                    rowName: '滚动2年',
                    atrTopRatioBtc: null,
                    atrTopRatioSymbols: null,
                },
                {
                    rowName: '2021年至今',
                    atrTopRatioBtc: null,
                    atrTopRatioSymbols: null,
                }               
            ],  
        }
    },

    created() {
        // 分析Data
        this.fetchReportBtcStats()
        this.fetchReportSymbolsStats()
    },

    methods: {
        fetchReportBtcStats(){
            var reportName = 'btc_stats'
            this.reportBtcStatsAvailable = false
            getBacktestReportByName(config.masterHost, reportName).then(response => {
                var data = response.results[0].data
                this.statsData1[0].atrBtc = data.atr_ptg_90d
                this.statsData1[0].atrStdevBtc = data.atr_ptg_std_90d
                this.statsData1[0].upTrendBtc = data.up_trend_ptg_90d
                this.statsData1[0].downTrendBtc = data.down_trend_ptg_90d
                this.statsData1[1].atrBtc = data.atr_ptg
                this.statsData1[1].atrStdevBtc = data.atr_ptg_std
                this.statsData1[1].upTrendBtc = data.up_trend_ptg
                this.statsData1[1].downTrendBtc = data.down_trend_ptg
                this.statsData2[0].atrTopRatioBtc = data.atr_top_ratio_2y
                this.statsData2[1].atrTopRatioBtc = data.atr_top_ratio
                this.reportBtcStatsAvailable = true
                this.statsUpdateTs = response.results[0].run_ts
            })
        },

        fetchReportSymbolsStats(){
            var reportName = 'symbols_stats'
            this.reportSymbolstatsAvailable = false
            getBacktestReportByName(config.masterHost, reportName).then(response => {
                var data = response.results[0].data
                this.statsData1[0].atrSymbols = data.atr_ptg_90d
                this.statsData1[0].atrStdevSymbols= data.atr_ptg_std_90d
                this.statsData1[0].upTrendSymbols = data.up_trend_ptg_90d
                this.statsData1[0].downTrendSymbols = data.down_trend_ptg_90d
                this.statsData1[1].atrSymbols = data.atr_ptg
                this.statsData1[1].atrStdevSymbols = data.atr_ptg_std
                this.statsData1[1].upTrendSymbols = data.up_trend_ptg
                this.statsData1[1].downTrendSymbols = data.down_trend_ptg
                this.statsData2[0].atrTopRatioSymbols = data.atr_top_ratio_2y
                this.statsData2[1].atrTopRatioSymbols = data.atr_top_ratio
                this.reportSymbolstatsAvailable = true
            })
        },

        toThousands: toThousands,
    },
}


</script>