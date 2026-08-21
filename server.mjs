import express from 'express';
import { SupplierControlTestingGovernance } from './domain.mjs';

const app = express();
app.use(express.json());
const platform = new SupplierControlTestingGovernance();

app.get('/health', (_request, response) => response.status(200).json({ status: 'ok', service: 'supplier-control-testing-governance-platform' }));
app.post('/controls', (request, response) => {
  try { response.status(201).json(platform.registerControl(request.body)); } catch (error) { response.status(400).json({ error: error.message }); }
});
app.post('/tests', (request, response) => {
  try { response.status(201).json(platform.scheduleTest(request.body)); } catch (error) { response.status(400).json({ error: error.message }); }
});
app.post('/tests/:testId/approve', (request, response) => {
  try { response.status(200).json(platform.approveTest({ testId: request.params.testId, ...request.body })); } catch (error) { response.status(400).json({ error: error.message }); }
});
app.post('/tests/:testId/result', (request, response) => {
  try { response.status(200).json(platform.recordResult({ testId: request.params.testId, ...request.body })); } catch (error) { response.status(400).json({ error: error.message }); }
});

const port = Number(process.env.PORT || 31100);
app.listen(port, '0.0.0.0', () => console.log(`supplier-control-testing-governance-platform listening on ${port}`));
