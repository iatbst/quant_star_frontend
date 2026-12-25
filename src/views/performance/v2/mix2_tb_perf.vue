<template>
    <div class="app-container" style="background-color: lightgray">
        <!-- 总体月度收益率表头 -->
        <el-row :gutter="0" type="flex"  style="background-color: white; margin-top: 20px">
            <div style="margin-left: 20px; margin-right: 20px; margin-top: 20px; margin-bottom: 0px; width: 100%">
                <h4 align="center">
                    低风险-2T
                </h4>
                <!-- 2021 ~ Now -->
                <el-col :span="4" align="center" v-for="headerData in monthPnlHeaders">
                    <el-table
                    :data="headerData"
                    :show-header="false"
                    :cell-style="{ background: '#f2f2f2' }"
                    v-loading="!reportAvailable"
                    style="width: 100%">
                        <el-table-column label="" min-width="10%" align="center">
                            <template slot-scope="scope">
                                <b>{{ scope.row.rowName }}</b>
                            </template>
                        </el-table-column>
        
                        <el-table-column label="" min-width="10%" align="center">
                            <template slot-scope="scope">
                                <span v-if="scope.row.value < 0" style="color: red">
                                    <b>{{ (scope.row.value*100).toFixed(1) }}%</b>
                                </span>
                                <span v-else>
                                    <b>{{ (scope.row.value*100).toFixed(1) }}%</b>
                                </span>
                            </template>
                        </el-table-column>
                    </el-table>
                </el-col>
            </div>
        </el-row>

        <!-- 总体月度收益率 -->
        <el-row :gutter="0" type="flex"  style="background-color: white; margin-top: 0px">
            <div style="margin-left: 20px; margin-right: 20px; margin-top: 0px; margin-bottom: 20px; width: 100%">
                <!-- 2021 ~ Now -->
                <el-col :span="4" align="center" v-for="monthPnl in monthPnls">
                    <el-table
                    :data="monthPnl"
                    :show-header="false"
                    v-loading="!reportAvailable"
                    style="width: 100%">
                        <el-table-column label="" min-width="10%" align="center">
                            <template slot-scope="scope">
                                {{ scope.row.rowName }}
                            </template>
                        </el-table-column>
        
                        <el-table-column label="" min-width="10%" align="center">
                            <template slot-scope="scope">
                                <span v-if="scope.row.pnl < 0" style="color: red">
                                    {{ (scope.row.pnl*100).toFixed(1) }}%
                                </span>
                                <span v-else>
                                    {{ (scope.row.pnl*100).toFixed(1) }}%
                                </span>
                            </template>
                        </el-table-column>
                    </el-table>
                </el-col>
            </div>
        </el-row>
        <div align="left">
            <span style="font-size: 12px;">
                数据更新时间: {{ updateTs | epochToTimestamp }}
            </span>
        </div>

        <el-row :gutter="0" type="flex"  style="background-color: white; margin-top: 20px">
            <div style="margin-left: 20px; margin-right: 20px; margin-top: 20px; margin-bottom: 20px; width: 100%">
                <!-- 夏普/索提诺比率 -->
                <el-col :span="12" align="center">
                    <el-table
                    :data="sharpeRatioData"
                    :header-cell-style="{ background: '#f2f2f2' }"
                    v-loading="!reportAvailable"
                    style="width: 100%;">
                        <el-table-column label="" min-width="10%" align="center">
                            <template slot-scope="scope">
                                {{ scope.row.rowName }}
                            </template>
                        </el-table-column>

                        <el-table-column label="夏普比率" min-width="10%" align="center">
                            <template slot-scope="scope">
                                {{ scope.row.sharpeRatio.toFixed(3) }}
                            </template>
                        </el-table-column>
        
                        <el-table-column label="索提诺比率" min-width="10%" align="center">
                            <template slot-scope="scope">
                                {{ scope.row.sortinoRatio.toFixed(3) }}
                            </template>
                        </el-table-column>
                    </el-table>
                </el-col>

                <!-- 回撤数据 -->
                <el-col :span="11" align="center" :offset="1">
                    <el-table
                    :data="drawBackData"
                    :header-cell-style="{ background: '#f2f2f2' }"
                    v-loading="!reportAvailable"
                    style="width: 100%">
                        <el-table-column label="实时回撤" min-width="10%" align="center">
                            <template slot-scope="scope">
                                {{ (scope.row.dd*100).toFixed(1) }}%
                            </template>
                        </el-table-column>

                        <el-table-column label="历史最大回撤" min-width="10%" align="center">
                            <template slot-scope="scope">
                                {{ (scope.row.mdd*100).toFixed(1) }}%
                            </template>
                        </el-table-column>
        
                        <el-table-column label="实时回撤日数" min-width="10%" align="center">
                            <template slot-scope="scope">
                                {{ scope.row.ddDays }}
                            </template>
                        </el-table-column>

                        <el-table-column label="历史最大回撤日数" min-width="10%" align="center">
                            <template slot-scope="scope">
                                {{ scope.row.mddDays }}
                            </template>
                        </el-table-column>
                    </el-table>
                </el-col>
            </div>
        </el-row>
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
            reportAvailable: false,

            // 月度收益
            monthPnlHeaders: [],
            monthPnls: [],
            statsUpdateTs: null,
            updateTs: null,

            // sharpe/sortino Ratios
            sharpeRatioData: [
                {
                    rowName: '滚动90日',
                    sharpeRatio: null,
                    sortinoRatio: null,
                },
                {
                    rowName: '2021年至今',
                    sharpeRatio: null,
                    sortinoRatio: null,
                }
            ],     

            // 回撤数据
            drawBackData: [
                {
                    dd: null,
                    mdd: null,
                    ddDays: null,
                    mddDays: null,
                }
            ],   
        }
    },

    created() {
        // 分析Data
        this.fetchReport()
    },

    methods: {
        fetchReport(){
            var reportName = 'mix2_tb_performance'
            
            this.reportAvailable = false
            getBacktestReportByName(config.masterHost, reportName).then(response => {
                // 月度收益
                var data = response.results[0].data.month_pnl
                for(let yearData of data){
                    var header = [
                        {
                            rowName: yearData.year,
                            value: yearData.pnl,
                        },
                        {
                            rowName: '平均',
                            value: yearData.avg_month_pnl,
                        },                          
                    ]
                    this.monthPnlHeaders.push(header)
                    
                    var monthPnl = []
                    for(let monthData of yearData.data){
                        monthPnl.push({
                            rowName: monthData.month + '月',
                            pnl: monthData.pnl
                        })
                    }
                    this.monthPnls.push(monthPnl)

                }
                this.updateTs = response.results[0].run_ts

                // 夏普比率
                this.sharpeRatioData[0].sharpeRatio = response.results[0].data.sharp_ratio_90
                this.sharpeRatioData[0].sortinoRatio = response.results[0].data.sortino_ratio_90
                this.sharpeRatioData[1].sharpeRatio = response.results[0].data.sharp_ratio
                this.sharpeRatioData[1].sortinoRatio = response.results[0].data.sortino_ratio
                

                // 回撤数据
                this.drawBackData[0].dd = response.results[0].data.mdd_data.dd
                this.drawBackData[0].mdd = response.results[0].data.mdd_data.mdd
                this.drawBackData[0].ddDays = response.results[0].data.mdd_data.dd_days
                this.drawBackData[0].mddDays = response.results[0].data.mdd_data.max_dd_days
                
                this.reportAvailable = true
            })
        },

        toThousands: toThousands,
    },
}


</script>