<!-- 
    模板: 展示worker的所有sp和对应的orders
-->
<template>
    <div class="app-container" align="center" >
        <div style="width: 90%; margin-top: 0px">
            <el-row :gutter="0" type="flex" style="margin-bottom: 10px">
                <!----------------------------------- 查询Bar --------------------------------------->
                <el-col :span="8" align="left">
                    <el-date-picker
                    style="margin-left: 50px"
                    v-model="datetimeRange"
                    type="daterange"
                    range-separator="至"
                    start-placeholder="开始时间"
                    end-placeholder="结束时间">
                    </el-date-picker>
                </el-col>

                <el-col :span="4">
                    <el-row style="margin-left: 20px">
                    <el-select v-model="pnlFilter.exchange" placeholder="交易所">
                        <el-option
                        v-for="item in ['any'].concat(config.exchanges)"
                        :key="item"
                        :label="item"
                        :value="item">
                        </el-option>
                    </el-select>  
                    </el-row>      
                </el-col>

                <el-col :span="4">
                    <el-row style="margin-left: 20px">
                        <el-input
                            v-model="pnlFilter.symbol"
                            placeholder="标的"
                        ></el-input> 
                    </el-row>      
                </el-col>

                <el-col :span="4">
                    <el-row style="margin-left: 20px">
                    <el-select v-model="pnlFilter.strategy" placeholder="策略">
                        <el-option
                        v-for="item in ['any'].concat(config.strategies)"
                        :key="item"
                        :label="config.strategyAlias[item]"
                        :value="item">
                        </el-option>
                    </el-select>  
                    </el-row>      
                </el-col>

                <el-col :span="6" align="left">
                    <el-row style="margin-left: 20px">
                        <el-col :span="12" :offset="0">
                            <el-button style="width: 100%" type="primary" @click="search()">
                                查询
                            </el-button>                             
                        </el-col>
                    </el-row>
                </el-col>
            </el-row>

            <el-row>
                <!--- 说明 --->
                <ul>
                    <li align="left" style="font-size: 15px">
                        时间段: {{ startDt }} ~ {{ endDt }}
                    </li>
                </ul>
            </el-row>

            <el-row :gutter="0" type="flex">
                <!----------------------------------- 分组pnl --------------------------------------->
                <el-table
                :data="pnlDatas"
                :header-cell-style="{ background: '#f2f2f2' }"
                @row-click="clickGroupPnl"
                v-loading="pnlDatasLoading"
                :cell-style="{cursor: 'pointer'}"
                show-summary
                :summary-method="getSummaries"
                >

                    <el-table-column align="center" label="交易所" min-width="25%">
                        <template slot-scope="scope">
                            {{ scope.row.exchange }}
                        </template>
                    </el-table-column>


                    <el-table-column align="center" label="策略" min-width="25%">
                        <template slot-scope="scope">
                            {{ strategyAlias[scope.row.strategy] }}
                        </template>
                    </el-table-column>

                    <el-table-column align="center" label="策略ID" min-width="25%">
                        <template slot-scope="scope">
                            {{ scope.row.strategyID }}
                        </template>
                    </el-table-column>

                    <el-table-column align="center" label="收益($)" min-width="25%">
                        <template slot-scope="scope">
                            <div v-if="scope.row.pnl !== null">
                                <span style="color: red" v-if="scope.row.pnl < 0">
                                {{ Number(scope.row.pnl.toFixed(0)) }}
                                </span>
                                <span style="color: green" v-else>
                                {{ Number(scope.row.pnl.toFixed(0)) }}
                                </span>
                            </div>
                        </template>
                    </el-table-column>
                </el-table> 

                <!-- Diaglog: workerPnls -->
                <el-dialog title="" :visible.sync="dialogWorkerPnlsVisible"  width="80%" append-to-body>
                    <div style="background-color: white; margin-bottom: 10px; margin-top: -20px">
                        <el-table
                        :data="workerPnlDatas"
                        :header-cell-style="{ background: '#f2f2f2' }"
                        :cell-style="{cursor: 'pointer'}"
                        show-summary
                        :summary-method="getSummaries"
                        >

                            <el-table-column align="center" label="交易所" min-width="25%">
                                <template slot-scope="scope">
                                    {{ scope.row.exchange }}
                                </template>
                            </el-table-column>


                            <el-table-column align="center" label="策略" min-width="25%">
                                <template slot-scope="scope">
                                    {{ strategyAlias[scope.row.strategy] }}
                                </template>
                            </el-table-column>

                            <el-table-column align="center" label="策略ID" min-width="25%">
                                <template slot-scope="scope">
                                    {{ scope.row.strategyID }}
                                </template>
                            </el-table-column>

                            <el-table-column align="center" label="Symbol" min-width="25%">
                                <template slot-scope="scope">
                                    {{ scope.row.symbol }}
                                </template>
                            </el-table-column>

                            <el-table-column align="center" label="收益($)" min-width="25%">
                                <template slot-scope="scope">
                                    <div v-if="scope.row.pnl !== null" @click="showWorkerTrades(scope.row.host, {id: scope.row.worker_id, name: scope.row.worker})">
                                        <span style="color: red" v-if="scope.row.pnl < 0">
                                        {{ scope.row.pnl.toFixed(0) }}
                                        </span>
                                        <span style="color: green" v-else>
                                        {{ scope.row.pnl.toFixed(0) }}
                                        </span>
                                    </div>
                                </template>
                            </el-table-column>
                        </el-table> 
                    </div>
                </el-dialog>

                <el-dialog title="" :visible.sync="dialogWorkerTradesVisible" width="60%" >
                    <!-- 指定worker的runs -->
                    <trades 
                        v-bind:trades="workerTrades"
                        v-bind:current-worker="currentWorker"
                        v-bind:current-pfo="currentPfo"
                        v-bind:trades-loading="workerTradesLoading"
                    ></trades>
                </el-dialog>
            </el-row>

            <el-row>
                <!--- 说明 --->
                <ul>
                    <li align="left" style="font-size: 10px">
                        时间范围选择遵守左闭右闭原则(2026-12-06 ~ 2026-12-07表示这2天产生的的收益)
                    </li>                    
                    <li align="left" style="font-size: 10px">
                        默认展示今年为止收益
                    </li>
                    <li align="left" style="font-size: 10px">
                        刷新频率:收益每日更新一次(北京时间0点)
                    </li>
                    <li align="left" style="font-size: 10px">
                        初始日期设置不得早于: {{ this.firstDBDateDisplay }}
                    </li>                    
                    <li align="left" style="font-size: 10px">
                        第一层表格展示策略层面的收益(即使收益为0也显示);第二层表格展示Worker层面的收益(如果收益为0则不显示)
                    </li>
                </ul>
            </el-row>
        </div>
    </div>
</template>

<script>
import tradeOrders from '@/views/orders/_trade_orders'
import config from '@/configs/system_configs'
import { utcToLocalTimestamp } from '@/utils/general'
import {toThousands} from '@/utils/general'
import { chineseString } from '@/utils/chinese'
import { toFixed } from  '@/utils/general'
import { getTradeById } from '@/api/trade'
import { getOrders } from '@/api/order'
import { getWalletDatas } from '@/api/wallet'
import { getWorkerDatas } from '@/api/worker'
import trades from '@/views/trade/_worker_trades'
import { getTradesByWorker } from '@/api/trade'
import { getBacktestReportByName } from '@/api/backtest_report'


export default {
    components: {
        trades,
    },

    watch: {

    },

    data() {
        return {
            strategyAlias: config.strategyAlias, 
            config: config,
            pfoHosts: config.pfoHosts,

            dialogWorkerPnlsVisible: false,
            tradeOrdersLoading: false,
            trade: null,
            tradeAvailable: false,

            currentWorker: null,
            currentPfo: null,
            workerTrades: null,
            dialogWorkerTradesVisible: false,
            workerTradesLoading: false,

            datetimeRange: [],

            pnlDatas: [],
            pnlDatasLoading: false,
            workerPnlDatas: [],

            btPnlDatas: {},

            pnlFilter: {
                'exchange': null,
                'symbol': null,
                'strategy': null
            },

            startDt: null,
            endDt: null,
            
            // 后台数据最早日期
            firstDBDate: '2026-12-06',
            firstDBDateDisplay: '2026-12-07'    // 展示时
        }
    },

    created() {
        // 初始化
        this.search()
    },


    methods: {
        search(){
            // 获取pnl
            this.getLivePnl()
        },

        // 获取实盘pnl
        getLivePnl(){
            // 准备起始和结束日期
            const date = new Date();
            date.setDate(date.getDate() - 1);
            const yesterdayDt = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

            if(this.datetimeRange.length == 2){
                var startDt = new Date(this.datetimeRange[0]);
                startDt.setDate(this.datetimeRange[0].getDate() - 1);   // 查询起始日期必须比设置的日期要早1日, 因为后台是按照日期记录当日结束时的pnl
                startDt = new Date(startDt.getTime() - startDt.getTimezoneOffset() * 60000).toISOString().slice(0, 10).replace('T', ' ');
                var endDt = this.datetimeRange[1]
                endDt = new Date(endDt.getTime() - endDt.getTimezoneOffset() * 60000).toISOString().slice(0, 10).replace('T', ' ');

                if (startDt < this.firstDBDate){
                    alert('初始日期不能早于' + this.firstDBDateDisplay + '!')
                    return
                }
                if (endDt > yesterdayDt){
                    alert('结束日期' + endDt + '不能超过昨日日期' + yesterdayDt + '!')
                    return
                }
                // 展示初始日期
                this.startDt = new Date(this.datetimeRange[0])
                this.startDt = new Date(this.startDt.getTime() - this.startDt.getTimezoneOffset() * 60000).toISOString().slice(0, 10).replace('T', ' ');
            } else {
                // 默认今年的pnl
                const firstDay = new Date(new Date().getFullYear(), 0, 1);
                var startDt = new Date(firstDay);
                startDt.setDate(firstDay.getDate() - 1);   // 查询起始日期必须比设置的日期要早1日, 因为后台是按照日期记录当日结束时的pnl
                startDt = new Date(startDt.getTime() - startDt.getTimezoneOffset() * 60000).toISOString().slice(0, 10).replace('T', ' ');
                
                if (startDt < this.firstDBDate){
                    startDt = this.firstDBDate   // 不能早于后台最早数据
                    // 展示初始日期
                    this.startDt = this.firstDBDateDisplay
                }  else {
                    // 展示初始日期
                    this.startDt = new Date(firstDay.getTime() - firstDay.getTimezoneOffset() * 60000).toISOString().slice(0, 10).replace('T', ' ');
                }
                var endDt = yesterdayDt    // 昨日日期  
                
                // temp
                if (endDt <= startDt){
                    alert('初始日期' + startDt + '必须超过结束日期' + endDt + '!')
                    return
                }
            }
            
            // 展示结束日期
            this.endDt = new Date(endDt)
            this.endDt = new Date(this.endDt.getTime() - this.endDt.getTimezoneOffset() * 60000).toISOString().slice(0, 10).replace('T', ' ');

            // 获取pnl
            this.pnlDatas = []
            this.pnlDatasLoading = true
            var count = 0
            var workerPnls = []
            // alert('开始爬取数据.')
            for(let host of this.pfoHosts){
                // 获取worker.data.pnl_line2
                // 注意: 是获取所有workers(包括已经下线的workers!)
                getWorkerDatas(host, 'worker,pnl_line2').then(response => {
                    count += 1

                    // 提取信息
                    var pnls = []
                    for(var i = 0; i < response.results.length; i++){
                        if(response.results[i].pnl_line2 !== null && startDt in response.results[i].pnl_line2 && endDt in response.results[i].pnl_line2){
                            // 只处理startDt和endDt都存在的pnl
                            var pnl = response.results[i]["pnl_line2"][endDt] - response.results[i]["pnl_line2"][startDt]
                            var exchange = response.results[i].worker.name.split('_')[0]    //worker第一位表示平台
                            var strategy = response.results[i].worker.strategy_name
                            var strategyID = response.results[i].worker.name.slice(-1,)     //worker最后一位表示子策略
                            var symbol = response.results[i].worker.product.symbol

                            // 过滤
                            if (this.pnlFilter.symbol != null && this.pnlFilter.symbol != '' && !symbol.includes(this.pnlFilter.symbol)){
                                continue
                            }
                            if (this.pnlFilter.exchange != null && this.pnlFilter.exchange != 'any' && this.pnlFilter.exchange != exchange){
                                continue
                            }
                            if (this.pnlFilter.strategy != null && this.pnlFilter.strategy != 'any' && this.pnlFilter.strategy != strategy){
                                // 特殊处理: trendline-break-tradfi-stock 和 trendline-break-tradfi-future
                                if (this.pnlFilter.strategy == 'trendline-break-tradfi-stock' || this.pnlFilter.strategy == 'trendline-break-tradfi-future'){
                                    if (strategy != 'trendline-break-tradfi'){
                                        continue
                                    }
                                } else {
                                    continue
                                }
                            }
                        
                            pnls.push({
                                'pnl': pnl,
                                'host': response.config.baseURL,
                                'worker': response.results[i].worker.name,
                                'worker_id': response.results[i].worker.id,
                                'symbol': symbol,
                                'strategy': strategy,
                                'strategyID': strategyID,  //worker最后一位表示子策略
                                'exchange': exchange
                            })
                        }
                    }
                    workerPnls = workerPnls.concat(pnls)

                    // alert('从host('+ response.config.baseURL + ')爬取数据成功.')

                    if (count === this.pfoHosts.length){
                        // 处理数据
                        // alert('所有数据爬取完成.')
                        this.parsePnl(workerPnls)
                        // alert('所有数据分析完成.')
                        this.pnlDatasLoading = false
                    }
                })
            }
        },

        // 把原始的workerPnl进行分组: 相同的exchange+strategy+strategyID分为一组
        parsePnl(workerPnls){
            var groupDatas = {}
            for(const data of workerPnls){
                var group = data.exchange + '_' + data.strategy + '_' + data.strategyID
                if (!(group in groupDatas)){
                    groupDatas[group] = {
                        'pnl': 0,
                        'workerPnls': [],
                        'exchange': data.exchange,
                        'strategy': data.strategy,
                        'strategyID': data.strategyID
                    }                  
                }
                if ((data.pnl != null && data.pnl != 0) || (data.bt_pnl_ptg != null && data.bt_pnl_ptg != 0)){
                    // 只展示非零的workerPnl
                    groupDatas[group].pnl += data.pnl
                    groupDatas[group].workerPnls.push(data)                  
                }
            }

            this.pnlDatas = Object.values(groupDatas)
            this.pnlDatas.sort((a, b) => b.pnl - a.pnl)
        },

        //展开workerPnl
        clickGroupPnl(row, ix){
            this.workerPnlDatas = row.workerPnls
            this.workerPnlDatas.sort((a, b) => b.pnl - a.pnl)
            this.dialogWorkerPnlsVisible = true
        },

        // 通过Dialog展示trades(注意, worker只包含id和name)
        showWorkerTrades(host, worker){
            this.dialogWorkerTradesVisible = true
            this.workerTradesLoading = true
            this.currentPfo = {host: host}
            this.currentWorker = worker
            getTradesByWorker(worker, this.currentPfo.host).then(response => {
                this.workerTrades = response.results
                this.workerTradesLoading = false
            })
        },

        getSummaries(param) {
            if (this.dialogWorkerPnlsVisible){
                // 内表
                var tableSumCol = 4
            } else {
                // 外表
                var tableSumCol = 3
            }
            const { columns, data } = param;
            const sums = [];
            columns.forEach((column, index) => {
            if (index === 0) {
                sums[index] = '合计';
                return;
            } else if(index == tableSumCol){
                var sum = 0
                for(let i = 0; i < data.length; i++){
                    sum += data[i].pnl
                }
                sums[index] = toThousands(Math.round(sum))         
                return;
            } else {        
                sums[index] = null
                return;
            }
            });

            return sums;
        },

        utcToLocalTimestamp: utcToLocalTimestamp,
        toThousands: toThousands,
        chineseString: chineseString,
        toFixed: toFixed,

    }
}
</script>