import {receive} from '../server/selfmaid-receipt.mjs';
export default (req,res)=>receive(req,res,'cleaning_quote');
