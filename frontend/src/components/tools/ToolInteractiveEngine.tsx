'use client';

import React, { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import { CheckSquare, Square, Plus, Trash2, RotateCcw, AlertTriangle, ShieldAlert } from 'lucide-react';

const CHART_COLORS = ['#3A5A40', '#588157', '#A3B18A', '#344E41', '#6B9080'];

export default function ToolInteractiveEngine({
  slug,
  onSummaryChange,
}: {
  slug: string;
  onSummaryChange?: (summary: string) => void;
}) {
  const [homeType, setHomeType] = useState('Single-Family House');
  const [propertyAge, setPropertyAge] = useState('10-25 years');
  const [homeSize, setHomeSize] = useState(1800);
  const [frequency, setFrequency] = useState<'Monthly' | 'Seasonal' | 'Yearly'>('Monthly');
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({});

  const [walls, setWalls] = useState([
    { id: 1, name: 'Wall 1', height: 9, width: 12 },
    { id: 2, name: 'Wall 2', height: 9, width: 14 },
  ]);
  const [doorsCount, setDoorsCount] = useState(1);
  const [windowsCount, setWindowsCount] = useState(2);
  const [coats, setCoats] = useState(2);
  const [coveragePerUnit, setCoveragePerUnit] = useState(350);
  const [paintWastage, setPaintWastage] = useState(10);

  const [rooms, setRooms] = useState([{ id: 1, name: 'Living Room', length: 16, width: 12 }]);
  const [floorMaterial, setFloorMaterial] = useState('Luxury Vinyl Plank');
  const [unitAreaSqFt, setUnitAreaSqFt] = useState(2.2);
  const [floorWastage, setFloorWastage] = useState(10);
  const [pricePerSqFt, setPricePerSqFt] = useState(4.5);

  const [repairItems, setRepairItems] = useState([
    { id: 1, task: 'Drywall & Trim Touch-Up', category: 'Maintenance', qty: 1, labor: 180, material: 65, extra: 20, actual: 260 },
    { id: 2, task: 'Faucet & Valve Refresh', category: 'Plumbing', qty: 1, labor: 140, material: 85, extra: 15, actual: 235 },
  ]);
  const [contingencyPct, setContingencyPct] = useState(15);

  const [problemType, setProblemType] = useState('Dampness');
  const [symptoms, setSymptoms] = useState<string[]>(['Musty odor', 'Discolored surface']);

  const [quotes, setQuotes] = useState([
    { id: 1, contractor: 'GreenLeaf Builders', labor: 1400, material: 950, extra: 150, hasWarranty: true, hasTimeline: true, hasCleanup: true },
    { id: 2, contractor: 'Summit Home Pros', labor: 1250, material: 800, extra: 0, hasWarranty: false, hasTimeline: true, hasCleanup: false },
  ]);

  const [applianceName, setApplianceName] = useState('Water Heater / HVAC Unit');
  const [currentAge, setCurrentAge] = useState(9);
  const [expectedLifespan, setExpectedLifespan] = useState(12);
  const [repairCost, setRepairCost] = useState(550);
  const [replacementCost, setReplacementCost] = useState(2400);
  const [annualMaintenance, setAnnualMaintenance] = useState(140);

  const [appliances, setAppliances] = useState([
    { id: 1, name: 'Air Conditioner / Heat Pump', watts: 1500, hoursPerDay: 5, daysPerMonth: 25 },
    { id: 2, name: 'Refrigerator', watts: 180, hoursPerDay: 24, daysPerMonth: 30 },
  ]);
  const [electricityRate, setElectricityRate] = useState(0.18);

  const [showerLiters, setShowerLiters] = useState(65);
  const [tapLiters, setTapLiters] = useState(25);
  const [toiletLiters, setToiletLiters] = useState(40);
  const [laundryLiters, setLaundryLiters] = useState(22);
  const [dishwasherLiters, setDishwasherLiters] = useState(12);
  const [leakLiters, setLeakLiters] = useState(5);
  const [waterRatePer1000L, setWaterRatePer1000L] = useState(2.4);

  const [emergencyTopic, setEmergencyTopic] = useState<'Gas Leak' | 'Electrical' | 'Flooding' | 'Fire' | 'Storm'>('Gas Leak');
  const [emergencyChecks, setEmergencyChecks] = useState<Record<string, boolean>>({});

  const [diyTask, setDiyTask] = useState('Patch drywall & repaint accent wall');
  const [skillLevel, setSkillLevel] = useState<'Beginner' | 'Intermediate' | 'Experienced'>('Beginner');
  const [hasDrill, setHasDrill] = useState(true);
  const [hasLadder, setHasLadder] = useState(true);

  const [propertyAddr, setPropertyAddr] = useState('142 Maple Grove Ave, Apt 4B');
  const [tenantName, setTenantName] = useState('Jordan Taylor');
  const [inspectionMode, setInspectionMode] = useState<'Move-In' | 'Move-Out'>('Move-In');
  const [roomName, setRoomName] = useState('Living Room');
  const [roomStatus, setRoomStatus] = useState({
    walls: 'Good',
    flooring: 'Good',
    doorsWindows: 'Good',
    plumbing: 'Good',
    electrical: 'Good',
  });
  const [inspectionNotes, setInspectionNotes] = useState('Clean surfaces, no visible leaks or cracked panes.');
  const [photoName, setPhotoName] = useState('');

  const notify = (txt: string) => {
    if (onSummaryChange) onSummaryChange(txt);
  };

  if (slug === 'home-maintenance-schedule-generator') {
    const tasksByFreq: Record<'Monthly' | 'Seasonal' | 'Yearly', { id: string; title: string; priority: string; desc: string }[]> = {
      Monthly: [
        { id: 'm1', title: 'Check under-sink pipes & P-traps', priority: 'High', desc: 'Inspect kitchens and bathrooms for drips, damp wood, or corrosion.' },
        { id: 'm2', title: 'Inspect HVAC air filter', priority: 'High', desc: `Clean or replace filter for ${homeSize} sq ft home.` },
        { id: 'm3', title: 'Test GFCI outlets & exhaust fans', priority: 'Medium', desc: 'Verify trip/reset buttons in wet areas and clear vent grilles.' },
      ],
      Seasonal: [
        { id: 's1', title: 'Clear gutters & verify downspout flow', priority: 'High', desc: 'Remove debris so runoff stays away from foundation walls.' },
        { id: 's2', title: 'Check weatherstripping & window caulk', priority: 'Medium', desc: 'Seal drafts to keep indoor temperatures steady.' },
        { id: 's3', title: 'Inspect exterior paint & siding', priority: 'Medium', desc: `Look for peeling or wear (${propertyAge} property).` },
      ],
      Yearly: [
        { id: 'y1', title: 'Schedule HVAC & water heater checkup', priority: 'High', desc: `Annual system check for ${homeType}.` },
        { id: 'y2', title: 'Test smoke & CO alarms', priority: 'High', desc: 'Replace batteries and verify audible alert across all floors.' },
        { id: 'y3', title: 'Inspect roof shingles, flashing & attic', priority: 'Medium', desc: 'Check for lifted shingles, moisture stains, or ventilation gaps.' },
      ],
    };

    const currentTasks = tasksByFreq[frequency];
    const completedCount = currentTasks.filter((t) => checkedIds[t.id]).length;

    return (
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold mb-1">Home Type</label>
            <select value={homeType} onChange={(e) => setHomeType(e.target.value)} className="form-select form-select-sm rounded-xl">
              <option>Single-Family House</option>
              <option>Apartment / Condo</option>
              <option>Townhouse</option>
              <option>Rental Property</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Property Age</label>
            <select value={propertyAge} onChange={(e) => setPropertyAge(e.target.value)} className="form-select form-select-sm rounded-xl">
              <option>0-5 years</option>
              <option>5-10 years</option>
              <option>10-25 years</option>
              <option>25+ years</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Home Size (sq ft)</label>
            <input
              type="number"
              min={200}
              max={20000}
              value={homeSize}
              onChange={(e) => setHomeSize(Number(e.target.value) || 0)}
              className="form-control form-control-sm rounded-xl"
            />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Schedule View</label>
            <select
              value={frequency}
              onChange={(e) => setFrequency(e.target.value as 'Monthly' | 'Seasonal' | 'Yearly')}
              className="form-select form-select-sm rounded-xl"
            >
              <option value="Monthly">Monthly Checklist</option>
              <option value="Seasonal">Seasonal Checklist</option>
              <option value="Yearly">Yearly Schedule</option>
            </select>
          </div>
        </div>

        <div className="rounded-2xl bg-[#F8F7F2] border border-[#DAD7CD] p-4 space-y-2.5">
          <div className="flex items-center justify-between text-xs font-bold text-[#3A5A40]">
            <span>{frequency} Tasks ({homeType})</span>
            <span>
              {completedCount}/{currentTasks.length} Completed
            </span>
          </div>
          {currentTasks.map((task) => {
            const done = Boolean(checkedIds[task.id]);
            return (
              <button
                key={task.id}
                type="button"
                onClick={() => {
                  const next = { ...checkedIds, [task.id]: !done };
                  setCheckedIds(next);
                  notify(`${frequency} maintenance: ${Object.values(next).filter(Boolean).length} tasks checked.`);
                }}
                className="w-full text-left p-3 rounded-xl bg-white border border-[#DAD7CD] flex items-start gap-2.5 cursor-pointer"
              >
                {done ? (
                  <CheckSquare className="w-4 h-4 text-[#588157] shrink-0 mt-0.5" />
                ) : (
                  <Square className="w-4 h-4 text-[#3A5A40] shrink-0 mt-0.5" />
                )}
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-xs font-bold ${done ? 'line-through text-gray-400' : 'text-[#243B2E]'}`}>
                      {task.title}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#DAD7CD]/60 text-[#3A5A40]">
                      {task.priority}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#344E41]/80 m-0 mt-0.5">{task.desc}</p>
                </div>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => {
            setCheckedIds({});
            setHomeSize(1800);
            setFrequency('Monthly');
          }}
          className="lnw-btn-outline px-4 py-2 text-xs inline-flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Schedule</span>
        </button>
      </div>
    );
  }

  if (slug === 'paint-quantity-calculator') {
    const grossArea = walls.reduce((acc, w) => acc + Math.max(0, w.height) * Math.max(0, w.width), 0);
    const openingsArea = Math.max(0, doorsCount) * 20 + Math.max(0, windowsCount) * 15;
    const netPaintableArea = Math.max(0, grossArea - openingsArea);
    const totalCoatArea = netPaintableArea * Math.max(1, coats);
    const wastageFactor = 1 + Math.max(0, paintWastage) / 100;
    const requiredGallons = (totalCoatArea * wastageFactor) / Math.max(1, coveragePerUnit);

    return (
      <div className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold">Walls (ft)</span>
            <button
              type="button"
              onClick={() => setWalls((prev) => [...prev, { id: Date.now(), name: `Wall ${prev.length + 1}`, height: 9, width: 10 }])}
              className="text-xs font-bold text-[#588157] inline-flex items-center gap-1 bg-transparent border-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Wall
            </button>
          </div>
          {walls.map((w, idx) => (
            <div key={w.id} className="grid grid-cols-12 gap-2 items-center">
              <span className="col-span-3 text-xs font-semibold truncate">{w.name}</span>
              <input
                type="number"
                min={1}
                value={w.height}
                onChange={(e) => {
                  const val = Number(e.target.value) || 0;
                  setWalls((prev) => prev.map((item, i) => (i === idx ? { ...item, height: val } : item)));
                }}
                placeholder="Height"
                className="col-span-4 form-control form-control-sm rounded-lg"
              />
              <input
                type="number"
                min={1}
                value={w.width}
                onChange={(e) => {
                  const val = Number(e.target.value) || 0;
                  setWalls((prev) => prev.map((item, i) => (i === idx ? { ...item, width: val } : item)));
                }}
                placeholder="Width"
                className="col-span-3 form-control form-control-sm rounded-lg"
              />
              <button
                type="button"
                disabled={walls.length <= 1}
                onClick={() => setWalls((prev) => prev.filter((_, i) => i !== idx))}
                aria-label="Remove wall"
                className="col-span-2 text-red-600 disabled:opacity-30 bg-transparent border-0 flex justify-center cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          <div>
            <label className="block text-[11px] font-bold mb-1">Doors</label>
            <input type="number" min={0} value={doorsCount} onChange={(e) => setDoorsCount(Number(e.target.value) || 0)} className="form-control form-control-sm rounded-lg" />
          </div>
          <div>
            <label className="block text-[11px] font-bold mb-1">Windows</label>
            <input type="number" min={0} value={windowsCount} onChange={(e) => setWindowsCount(Number(e.target.value) || 0)} className="form-control form-control-sm rounded-lg" />
          </div>
          <div>
            <label className="block text-[11px] font-bold mb-1">Coats</label>
            <input type="number" min={1} max={5} value={coats} onChange={(e) => setCoats(Number(e.target.value) || 1)} className="form-control form-control-sm rounded-lg" />
          </div>
          <div>
            <label className="block text-[11px] font-bold mb-1">SqFt/Gal</label>
            <input type="number" min={50} value={coveragePerUnit} onChange={(e) => setCoveragePerUnit(Number(e.target.value) || 350)} className="form-control form-control-sm rounded-lg" />
          </div>
          <div>
            <label className="block text-[11px] font-bold mb-1">Wastage %</label>
            <input type="number" min={0} max={50} value={paintWastage} onChange={(e) => setPaintWastage(Number(e.target.value) || 0)} className="form-control form-control-sm rounded-lg" />
          </div>
        </div>

        <div className="rounded-2xl bg-[#F8F7F2] border border-[#DAD7CD] p-4 grid grid-cols-3 gap-3 text-center">
          <div>
            <div className="text-[11px] text-[#344E41]/75 font-semibold">Net Paintable Area</div>
            <div className="text-base font-extrabold text-[#243B2E]">{netPaintableArea.toFixed(1)} sq ft</div>
          </div>
          <div>
            <div className="text-[11px] text-[#344E41]/75 font-semibold">Total Coat Area</div>
            <div className="text-base font-extrabold text-[#3A5A40]">{totalCoatArea.toFixed(1)} sq ft</div>
          </div>
          <div>
            <div className="text-[11px] text-[#344E41]/75 font-semibold">Estimated Paint</div>
            <div className="text-base font-extrabold text-[#588157]">{requiredGallons.toFixed(2)} gal</div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === 'flooring-material-calculator') {
    const baseArea = rooms.reduce((sum, r) => sum + Math.max(0, r.length) * Math.max(0, r.width), 0);
    const totalAreaWithWaste = baseArea * (1 + Math.max(0, floorWastage) / 100);
    const unitsNeeded = Math.ceil(totalAreaWithWaste / Math.max(0.25, unitAreaSqFt));
    const estimatedCost = totalAreaWithWaste * Math.max(0, pricePerSqFt);

    return (
      <div className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold">Rooms (ft)</span>
            <button
              type="button"
              onClick={() => setRooms((prev) => [...prev, { id: Date.now(), name: `Room ${prev.length + 1}`, length: 12, width: 10 }])}
              className="text-xs font-bold text-[#588157] inline-flex items-center gap-1 bg-transparent border-0 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Room
            </button>
          </div>
          {rooms.map((r, idx) => (
            <div key={r.id} className="grid grid-cols-12 gap-2 items-center">
              <input
                type="text"
                value={r.name}
                onChange={(e) => setRooms((prev) => prev.map((item, i) => (i === idx ? { ...item, name: e.target.value } : item)))}
                className="col-span-4 form-control form-control-sm rounded-lg"
              />
              <input
                type="number"
                min={1}
                value={r.length}
                onChange={(e) => setRooms((prev) => prev.map((item, i) => (i === idx ? { ...item, length: Number(e.target.value) || 0 } : item)))}
                className="col-span-3 form-control form-control-sm rounded-lg"
              />
              <input
                type="number"
                min={1}
                value={r.width}
                onChange={(e) => setRooms((prev) => prev.map((item, i) => (i === idx ? { ...item, width: Number(e.target.value) || 0 } : item)))}
                className="col-span-3 form-control form-control-sm rounded-lg"
              />
              <button
                type="button"
                disabled={rooms.length <= 1}
                onClick={() => setRooms((prev) => prev.filter((_, i) => i !== idx))}
                className="col-span-2 text-red-600 disabled:opacity-30 bg-transparent border-0 flex justify-center cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div>
            <label className="block text-[11px] font-bold mb-1">Material</label>
            <select value={floorMaterial} onChange={(e) => setFloorMaterial(e.target.value)} className="form-select form-select-sm rounded-lg">
              <option>Luxury Vinyl Plank</option>
              <option>Hardwood Planks</option>
              <option>Ceramic / Porcelain Tile</option>
              <option>Carpet Tiles</option>
            </select>
          </div>
          <div>
            <label className="block text-[11px] font-bold mb-1">SqFt / Tile or Plank</label>
            <input type="number" step="0.1" min={0.25} value={unitAreaSqFt} onChange={(e) => setUnitAreaSqFt(Number(e.target.value) || 1)} className="form-control form-control-sm rounded-lg" />
          </div>
          <div>
            <label className="block text-[11px] font-bold mb-1">Wastage %</label>
            <input type="number" min={0} max={50} value={floorWastage} onChange={(e) => setFloorWastage(Number(e.target.value) || 0)} className="form-control form-control-sm rounded-lg" />
          </div>
          <div>
            <label className="block text-[11px] font-bold mb-1">Cost / SqFt ($)</label>
            <input type="number" step="0.25" min={0} value={pricePerSqFt} onChange={(e) => setPricePerSqFt(Number(e.target.value) || 0)} className="form-control form-control-sm rounded-lg" />
          </div>
        </div>

        <div className="rounded-2xl bg-[#F8F7F2] border border-[#DAD7CD] p-4 grid grid-cols-3 gap-3 text-center">
          <div>
            <div className="text-[11px] text-[#344E41]/75 font-semibold">Area w/ Wastage</div>
            <div className="text-base font-extrabold text-[#243B2E]">{totalAreaWithWaste.toFixed(1)} sq ft</div>
          </div>
          <div>
            <div className="text-[11px] text-[#344E41]/75 font-semibold">Tiles / Planks Needed</div>
            <div className="text-base font-extrabold text-[#3A5A40]">{unitsNeeded} units</div>
          </div>
          <div>
            <div className="text-[11px] text-[#344E41]/75 font-semibold">Estimated Cost</div>
            <div className="text-base font-extrabold text-[#588157]">${estimatedCost.toFixed(2)}</div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === 'home-repair-cost-breakdown-planner') {
    const subtotal = repairItems.reduce(
      (s, item) => s + (item.labor + item.material + item.extra) * Math.max(1, item.qty),
      0
    );
    const contingencyAmt = subtotal * (Math.max(0, contingencyPct) / 100);
    const totalEstimated = subtotal + contingencyAmt;
    const totalActual = repairItems.reduce((s, item) => s + item.actual, 0);

    const chartData = repairItems.map((r) => ({
      name: r.task.slice(0, 14),
      Estimated: (r.labor + r.material + r.extra) * Math.max(1, r.qty),
      Actual: r.actual,
    }));

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold">Repair Tasks</span>
          <button
            type="button"
            onClick={() =>
              setRepairItems((prev) => [
                ...prev,
                { id: Date.now(), task: `Repair Item ${prev.length + 1}`, category: 'Maintenance', qty: 1, labor: 100, material: 50, extra: 0, actual: 150 },
              ])
            }
            className="text-xs font-bold text-[#588157] inline-flex items-center gap-1 bg-transparent border-0 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Task
          </button>
        </div>

        <div className="space-y-2">
          {repairItems.map((item, idx) => (
            <div key={item.id} className="grid grid-cols-12 gap-1.5 items-center bg-[#F8F7F2] p-2 rounded-xl border border-[#DAD7CD]">
              <input
                type="text"
                value={item.task}
                onChange={(e) => setRepairItems((prev) => prev.map((r, i) => (i === idx ? { ...r, task: e.target.value } : r)))}
                className="col-span-4 form-control form-control-sm rounded-lg"
              />
              <input
                type="number"
                value={item.labor}
                onChange={(e) => setRepairItems((prev) => prev.map((r, i) => (i === idx ? { ...r, labor: Number(e.target.value) || 0 } : r)))}
                placeholder="Labor"
                className="col-span-2 form-control form-control-sm rounded-lg"
              />
              <input
                type="number"
                value={item.material}
                onChange={(e) => setRepairItems((prev) => prev.map((r, i) => (i === idx ? { ...r, material: Number(e.target.value) || 0 } : r)))}
                placeholder="Mat"
                className="col-span-2 form-control form-control-sm rounded-lg"
              />
              <input
                type="number"
                value={item.actual}
                onChange={(e) => setRepairItems((prev) => prev.map((r, i) => (i === idx ? { ...r, actual: Number(e.target.value) || 0 } : r)))}
                placeholder="Actual"
                className="col-span-3 form-control form-control-sm rounded-lg"
              />
              <button
                type="button"
                disabled={repairItems.length <= 1}
                onClick={() => setRepairItems((prev) => prev.filter((_, i) => i !== idx))}
                className="col-span-1 text-red-600 disabled:opacity-30 bg-transparent border-0 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <label className="text-xs font-bold">Contingency %:</label>
          <input
            type="number"
            min={0}
            max={100}
            value={contingencyPct}
            onChange={(e) => setContingencyPct(Number(e.target.value) || 0)}
            className="w-24 form-control form-control-sm rounded-lg"
          />
        </div>

        <div className="rounded-2xl bg-[#F8F7F2] border border-[#DAD7CD] p-3 grid grid-cols-3 gap-2 text-center">
          <div>
            <div className="text-[11px] text-[#344E41]/75">Contingency</div>
            <div className="text-sm font-extrabold text-[#3A5A40]">${contingencyAmt.toFixed(2)}</div>
          </div>
          <div>
            <div className="text-[11px] text-[#344E41]/75">Total Estimated</div>
            <div className="text-sm font-extrabold text-[#588157]">${totalEstimated.toFixed(2)}</div>
          </div>
          <div>
            <div className="text-[11px] text-[#344E41]/75">Actual Spend</div>
            <div className="text-sm font-extrabold text-[#243B2E]">${totalActual.toFixed(2)}</div>
          </div>
        </div>

        <div className="h-44 w-full bg-white rounded-xl p-2 border border-[#DAD7CD]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#DAD7CD" />
              <XAxis dataKey="name" tick={{ fontSize: 10 }} />
              <YAxis tick={{ fontSize: 10 }} />
              <Tooltip />
              <Bar dataKey="Estimated" fill="#588157" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Actual" fill="#344E41" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    );
  }

  if (slug === 'home-problem-diagnosis-tool') {
    const diagnosisMap: Record<string, { causes: string[]; steps: string[]; proNote: string }> = {
      Dampness: {
        causes: ['Elevated indoor humidity or poor ventilation', 'Exterior moisture entry through seals, grading, or masonry'],
        steps: ['Measure indoor humidity and improve airflow/dehumidification', 'Inspect nearby plumbing lines and exterior caulking'],
        proNote: 'Consult a licensed inspector or specialist if moisture persists or affects structural framing.',
      },
      'Water leakage': {
        causes: ['Worn supply line washers/seals or loose fittings', 'Roof flashing gaps or clogged drainage'],
        steps: ['Turn off the local shut-off valve if water is actively leaking', 'Dry the area thoroughly and identify the highest point of moisture'],
        proNote: 'Call a licensed plumber immediately for active burst pipes or major leaks.',
      },
      'Wall cracks': {
        causes: ['Normal seasonal expansion/contraction or drywall settling', 'Underlying moisture or foundation movement'],
        steps: ['Note whether cracks are hairline surface lines or widening/diagonal', 'Monitor over time and check nearby doors/windows for sticking'],
        proNote: 'Have a structural engineer or qualified builder evaluate wide or progressive cracks.',
      },
      Mold: {
        causes: ['Ongoing dampness, condensation, or unaddressed leaks', 'Poor bathroom/kitchen exhaust ventilation'],
        steps: ['Address the underlying moisture source first', 'Avoid disturbing large mold areas without proper protection'],
        proNote: 'Seek professional remediation for larger affected areas or health sensitivities.',
      },
    };
    const info = diagnosisMap[problemType] || diagnosisMap.Dampness;
    const allSymptoms = ['Musty odor', 'Discolored surface', 'Peeling coating', 'Damp touch', 'Draft or moisture trail'];

    return (
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-bold mb-1">Select Home Issue</label>
          <select value={problemType} onChange={(e) => setProblemType(e.target.value)} className="form-select form-select-sm rounded-xl">
            <option>Dampness</option>
            <option>Water leakage</option>
            <option>Wall cracks</option>
            <option>Mold</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold mb-1.5">Observed Symptoms</label>
          <div className="flex flex-wrap gap-2">
            {allSymptoms.map((s) => {
              const active = symptoms.includes(s);
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() =>
                    setSymptoms((prev) => (active ? prev.filter((x) => x !== s) : [...prev, s]))
                  }
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${
                    active ? 'bg-[#588157] text-white border-[#588157]' : 'bg-white text-[#344E41] border-[#DAD7CD]'
                  }`}
                >
                  {s}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl bg-[#F8F7F2] border border-[#DAD7CD] p-4 space-y-2.5 text-xs">
          <div className="font-bold text-[#243B2E]">Possible Causes (Educational Overview — Not a Definitive Diagnosis)</div>
          <ul className="m-0 pl-4 space-y-1 text-[#344E41]">
            {info.causes.map((c) => <li key={c}>{c}</li>)}
          </ul>
          <div className="font-bold text-[#3A5A40] pt-1">Recommended Next Steps</div>
          <ul className="m-0 pl-4 space-y-1 text-[#344E41]">
            {info.steps.map((st) => <li key={st}>{st}</li>)}
          </ul>
          <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{info.proNote}</span>
          </div>
        </div>
      </div>
    );
  }

  if (slug === 'contractor-quote-checker') {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold">Compare Quotations</span>
          <button
            type="button"
            onClick={() =>
              setQuotes((prev) => [
                ...prev,
                { id: Date.now(), contractor: `Contractor ${prev.length + 1}`, labor: 1100, material: 700, extra: 100, hasWarranty: true, hasTimeline: true, hasCleanup: true },
              ])
            }
            className="text-xs font-bold text-[#588157] inline-flex items-center gap-1 bg-transparent border-0 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" /> Add Quote
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="bg-[#DAD7CD]/50 text-[#243B2E]">
                <th className="p-2 text-left">Contractor</th>
                <th className="p-2 text-right">Labor</th>
                <th className="p-2 text-right">Materials</th>
                <th className="p-2 text-right">Extra</th>
                <th className="p-2 text-right">Total</th>
                <th className="p-2 text-left">Completeness</th>
              </tr>
            </thead>
            <tbody>
              {quotes.map((q, i) => {
                const total = q.labor + q.material + q.extra;
                const missing = [
                  !q.hasWarranty ? 'Warranty' : null,
                  !q.hasTimeline ? 'Timeline' : null,
                  !q.hasCleanup ? 'Cleanup' : null,
                ].filter(Boolean);

                return (
                  <tr key={q.id} className="border-b border-[#DAD7CD]">
                    <td className="p-2 font-bold">
                      <input
                        type="text"
                        value={q.contractor}
                        onChange={(e) => setQuotes((prev) => prev.map((item, idx) => (idx === i ? { ...item, contractor: e.target.value } : item)))}
                        className="form-control form-control-sm rounded-lg"
                      />
                    </td>
                    <td className="p-2 text-right">${q.labor}</td>
                    <td className="p-2 text-right">${q.material}</td>
                    <td className="p-2 text-right">${q.extra}</td>
                    <td className="p-2 text-right font-extrabold text-[#3A5A40]">${total}</td>
                    <td className="p-2">
                      {missing.length === 0 ? (
                        <span className="text-[#588157] font-bold">Complete</span>
                      ) : (
                        <span className="text-amber-700 font-semibold">Missing: {missing.join(', ')}</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (slug === 'repair-vs-replace-calculator') {
    const remainingYears = Math.max(1, expectedLifespan - currentAge);
    const projectedRepair3Yr = repairCost + annualMaintenance * Math.min(3, remainingYears);
    const recommendation =
      currentAge >= expectedLifespan || repairCost > replacementCost * 0.5
        ? 'Replacement may be more cost-effective over time'
        : 'Repair may be reasonable if no major recurring issues exist';

    const chartData = [
      { label: 'Repair + Upkeep', cost: projectedRepair3Yr },
      { label: 'Replacement', cost: replacementCost },
    ];

    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          <div className="col-span-2 sm:col-span-3">
            <label className="block text-xs font-bold mb-1">Appliance / Equipment</label>
            <input type="text" value={applianceName} onChange={(e) => setApplianceName(e.target.value)} className="form-control form-control-sm rounded-xl" />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Age (yrs)</label>
            <input type="number" min={0} value={currentAge} onChange={(e) => setCurrentAge(Number(e.target.value) || 0)} className="form-control form-control-sm rounded-xl" />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Lifespan (yrs)</label>
            <input type="number" min={1} value={expectedLifespan} onChange={(e) => setExpectedLifespan(Number(e.target.value) || 1)} className="form-control form-control-sm rounded-xl" />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Annual Upkeep ($)</label>
            <input type="number" min={0} value={annualMaintenance} onChange={(e) => setAnnualMaintenance(Number(e.target.value) || 0)} className="form-control form-control-sm rounded-xl" />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Repair Cost ($)</label>
            <input type="number" min={0} value={repairCost} onChange={(e) => setRepairCost(Number(e.target.value) || 0)} className="form-control form-control-sm rounded-xl" />
          </div>
          <div className="col-span-2">
            <label className="block text-xs font-bold mb-1">Replacement Cost ($)</label>
            <input type="number" min={0} value={replacementCost} onChange={(e) => setReplacementCost(Number(e.target.value) || 0)} className="form-control form-control-sm rounded-xl" />
          </div>
        </div>

        <div className="rounded-2xl bg-[#F8F7F2] border border-[#DAD7CD] p-4 text-xs space-y-2">
          <div className="font-extrabold text-[#243B2E] text-sm">{recommendation}</div>
          <div className="text-[#344E41]">
            3-Year Repair + Upkeep Estimate: <strong>${projectedRepair3Yr.toFixed(2)}</strong> vs. Replacement: <strong>${replacementCost.toFixed(2)}</strong>
          </div>
          <div className="h-36 pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#DAD7CD" />
                <XAxis dataKey="label" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="cost" fill="#588157" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    );
  }

  if (slug === 'home-energy-cost-calculator') {
    const rows = appliances.map((a) => {
      const monthlyKwh = (a.watts * a.hoursPerDay * a.daysPerMonth) / 1000;
      const monthlyCost = monthlyKwh * electricityRate;
      return { ...a, monthlyKwh, monthlyCost };
    });
    const totalMonthlyKwh = rows.reduce((s, r) => s + r.monthlyKwh, 0);
    const totalMonthlyCost = rows.reduce((s, r) => s + r.monthlyCost, 0);

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <label className="text-xs font-bold">Rate ($/kWh):</label>
          <input
            type="number"
            step="0.01"
            value={electricityRate}
            onChange={(e) => setElectricityRate(Number(e.target.value) || 0)}
            className="w-24 form-control form-control-sm rounded-lg"
          />
        </div>

        <div className="space-y-2">
          {appliances.map((a, idx) => (
            <div key={a.id} className="grid grid-cols-12 gap-2 items-center bg-[#F8F7F2] p-2 rounded-xl border border-[#DAD7CD]">
              <input
                type="text"
                value={a.name}
                onChange={(e) => setAppliances((prev) => prev.map((item, i) => (i === idx ? { ...item, name: e.target.value } : item)))}
                className="col-span-5 form-control form-control-sm rounded-lg"
              />
              <input
                type="number"
                value={a.watts}
                onChange={(e) => setAppliances((prev) => prev.map((item, i) => (i === idx ? { ...item, watts: Number(e.target.value) || 0 } : item)))}
                placeholder="Watts"
                className="col-span-3 form-control form-control-sm rounded-lg"
              />
              <input
                type="number"
                value={a.hoursPerDay}
                onChange={(e) => setAppliances((prev) => prev.map((item, i) => (i === idx ? { ...item, hoursPerDay: Number(e.target.value) || 0 } : item)))}
                placeholder="Hrs/d"
                className="col-span-2 form-control form-control-sm rounded-lg"
              />
              <input
                type="number"
                value={a.daysPerMonth}
                onChange={(e) => setAppliances((prev) => prev.map((item, i) => (i === idx ? { ...item, daysPerMonth: Number(e.target.value) || 0 } : item)))}
                placeholder="Days"
                className="col-span-2 form-control form-control-sm rounded-lg"
              />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() =>
            setAppliances((prev) => [
              ...prev,
              { id: Date.now(), name: `Appliance ${prev.length + 1}`, watts: 100, hoursPerDay: 3, daysPerMonth: 30 },
            ])
          }
          className="text-xs font-bold text-[#588157] inline-flex items-center gap-1 bg-transparent border-0 cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" /> Add Appliance
        </button>

        <div className="rounded-2xl bg-[#F8F7F2] border border-[#DAD7CD] p-4 grid grid-cols-3 gap-3 text-center">
          <div>
            <div className="text-[11px] text-[#344E41]/75">Daily Cost</div>
            <div className="text-base font-extrabold text-[#243B2E]">${(totalMonthlyCost / 30).toFixed(2)}</div>
          </div>
          <div>
            <div className="text-[11px] text-[#344E41]/75">Monthly ({totalMonthlyKwh.toFixed(0)} kWh)</div>
            <div className="text-base font-extrabold text-[#3A5A40]">${totalMonthlyCost.toFixed(2)}</div>
          </div>
          <div>
            <div className="text-[11px] text-[#344E41]/75">Yearly Estimate</div>
            <div className="text-base font-extrabold text-[#588157]">${(totalMonthlyCost * 12).toFixed(2)}</div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === 'water-usage-cost-calculator') {
    const dailyLiters =
      showerLiters + tapLiters + toiletLiters + laundryLiters + dishwasherLiters + leakLiters;
    const monthlyLiters = dailyLiters * 30;
    const monthlyCost = (monthlyLiters / 1000) * waterRatePer1000L;

    const pieData = [
      { name: 'Showers', value: showerLiters },
      { name: 'Taps', value: tapLiters },
      { name: 'Toilets', value: toiletLiters },
      { name: 'Laundry/Dish', value: laundryLiters + dishwasherLiters },
      { name: 'Leaks', value: leakLiters },
    ];

    return (
      <div className="space-y-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
          <div>
            <label className="font-bold block mb-1">Showers (L/day)</label>
            <input type="number" value={showerLiters} onChange={(e) => setShowerLiters(Number(e.target.value) || 0)} className="form-control form-control-sm rounded-lg" />
          </div>
          <div>
            <label className="font-bold block mb-1">Taps (L/day)</label>
            <input type="number" value={tapLiters} onChange={(e) => setTapLiters(Number(e.target.value) || 0)} className="form-control form-control-sm rounded-lg" />
          </div>
          <div>
            <label className="font-bold block mb-1">Toilets (L/day)</label>
            <input type="number" value={toiletLiters} onChange={(e) => setToiletLiters(Number(e.target.value) || 0)} className="form-control form-control-sm rounded-lg" />
          </div>
          <div>
            <label className="font-bold block mb-1">Washing (L/day)</label>
            <input type="number" value={laundryLiters} onChange={(e) => setLaundryLiters(Number(e.target.value) || 0)} className="form-control form-control-sm rounded-lg" />
          </div>
          <div>
            <label className="font-bold block mb-1">Dishwasher (L/day)</label>
            <input type="number" value={dishwasherLiters} onChange={(e) => setDishwasherLiters(Number(e.target.value) || 0)} className="form-control form-control-sm rounded-lg" />
          </div>
          <div>
            <label className="font-bold block mb-1">Rate ($ / 1,000L)</label>
            <input type="number" step="0.1" value={waterRatePer1000L} onChange={(e) => setWaterRatePer1000L(Number(e.target.value) || 0)} className="form-control form-control-sm rounded-lg" />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center bg-[#F8F7F2] rounded-2xl p-4 border border-[#DAD7CD]">
          <div className="space-y-1 text-xs">
            <div>Daily Usage: <strong>{dailyLiters} L</strong></div>
            <div>Monthly Usage: <strong>{monthlyLiters.toLocaleString()} L</strong></div>
            <div>Estimated Monthly Cost: <strong className="text-[#588157]">${monthlyCost.toFixed(2)}</strong></div>
            <div>Estimated Yearly Cost: <strong>${(monthlyCost * 12).toFixed(2)}</strong></div>
          </div>
          <div className="h-36">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={52}>
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={CHART_COLORS[i % CHART_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    );
  }

  if (slug === 'home-emergency-action-center') {
    const guidanceMap: Record<string, string[]> = {
      'Gas Leak': [
        'Evacuate everyone from the building immediately—do not stay inside to investigate.',
        'Do not use light switches, phones indoors, matches, or create any spark.',
        'Call local emergency services and your gas utility provider from a safe distance.',
      ],
      Electrical: [
        'If safe and dry, switch off the affected circuit breaker or main power—stay away from downed wires or sparks.',
        'Never touch wet appliances or standing water near electrical outlets.',
        'Call emergency services for fire/arcing or a licensed electrician for faults.',
      ],
      Flooding: [
        'Move people and pets to higher ground and avoid walking through moving or electrically energized floodwater.',
        'Shut off main power/water only if completely safe and dry.',
        'Contact local emergency authorities if water threatens life or property.',
      ],
      Fire: [
        'Alert household members, exit immediately using the nearest safe route, and stay low under smoke.',
        'Call your local fire/emergency number right away—never go back inside for belongings.',
      ],
      Storm: [
        'Move indoors away from windows and skylights; keep flashlights and emergency contacts ready.',
        'Monitor official weather alerts and call emergency services if danger arises.',
      ],
    };

    const supplyList = [
      'Flashlight & spare batteries',
      'First-aid kit & essential medications',
      'Bottled drinking water & non-perishable food',
      'Portable phone charger & emergency contact list',
    ];

    return (
      <div className="space-y-4">
        <div className="flex flex-wrap gap-1.5">
          {(['Gas Leak', 'Electrical', 'Flooding', 'Fire', 'Storm'] as const).map((topic) => (
            <button
              key={topic}
              type="button"
              onClick={() => setEmergencyTopic(topic)}
              className={`px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer ${
                emergencyTopic === topic
                  ? 'bg-[#344E41] text-white border-[#344E41]'
                  : 'bg-white text-[#344E41] border-[#DAD7CD]'
              }`}
            >
              {topic}
            </button>
          ))}
        </div>

        <div className="rounded-2xl bg-red-50 border border-red-200 p-4 text-xs text-red-950 space-y-2">
          <div className="font-extrabold flex items-center gap-1.5 text-sm">
            <ShieldAlert className="w-4 h-4 text-red-700 shrink-0" />
            <span>{emergencyTopic} — Prioritize Evacuation &amp; Emergency Services</span>
          </div>
          <ul className="m-0 pl-4 space-y-1">
            {(guidanceMap[emergencyTopic] || []).map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl bg-[#F8F7F2] border border-[#DAD7CD] p-4 space-y-2">
          <div className="text-xs font-bold text-[#243B2E]">Emergency Supply Checklist</div>
          {supplyList.map((item) => {
            const done = Boolean(emergencyChecks[item]);
            return (
              <button
                key={item}
                type="button"
                onClick={() => setEmergencyChecks((prev) => ({ ...prev, [item]: !done }))}
                className="w-full text-left flex items-center gap-2 text-xs text-[#344E41] bg-transparent border-0 cursor-pointer py-0.5"
              >
                {done ? <CheckSquare className="w-4 h-4 text-[#588157]" /> : <Square className="w-4 h-4 text-[#3A5A40]" />}
                <span className={done ? 'line-through text-gray-400' : ''}>{item}</span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  if (slug === 'diy-repair-difficulty-checker') {
    const rating =
      skillLevel === 'Beginner'
        ? 'Moderate (Plan Carefully)'
        : skillLevel === 'Intermediate'
        ? 'Accessible with Prep'
        : 'Straightforward';
    const estTime = skillLevel === 'Beginner' ? '3–5 hours' : '1.5–3 hours';

    return (
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-bold mb-1">Repair Task</label>
          <input type="text" value={diyTask} onChange={(e) => setDiyTask(e.target.value)} className="form-control form-control-sm rounded-xl" />
        </div>
        <div>
          <label className="block text-xs font-bold mb-1">Your Experience Level</label>
          <select
            value={skillLevel}
            onChange={(e) => setSkillLevel(e.target.value as 'Beginner' | 'Intermediate' | 'Experienced')}
            className="form-select form-select-sm rounded-xl"
          >
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Experienced">Experienced</option>
          </select>
        </div>
        <div className="flex flex-wrap gap-4 text-xs font-semibold">
          <label className="inline-flex items-center gap-1.5 cursor-pointer">
            <input type="checkbox" checked={hasDrill} onChange={(e) => setHasDrill(e.target.checked)} />
            <span>Cordless Drill Available</span>
          </label>
          <label className="inline-flex items-center gap-1.5 cursor-pointer">
            <input type="checkbox" checked={hasLadder} onChange={(e) => setHasLadder(e.target.checked)} />
            <span>Step Ladder Available</span>
          </label>
        </div>

        <div className="rounded-2xl bg-[#F8F7F2] border border-[#DAD7CD] p-4 space-y-1.5 text-xs">
          <div>Difficulty Assessment: <strong className="text-[#3A5A40]">{rating}</strong></div>
          <div>Estimated Time Range: <strong>{estTime}</strong></div>
          <div>Safety Gear: <strong>Eye protection, gloves, and proper ventilation</strong></div>
          <div className="text-[#344E41]/80 pt-1">
            Tip: Hire a licensed specialist if the task involves live electrical wiring, gas lines, or structural load changes.
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
        <div>
          <label className="font-bold block mb-1">Inspection Type</label>
          <select
            value={inspectionMode}
            onChange={(e) => setInspectionMode(e.target.value as 'Move-In' | 'Move-Out')}
            className="form-select form-select-sm rounded-lg"
          >
            <option value="Move-In">Move-In Report</option>
            <option value="Move-Out">Move-Out Report</option>
          </select>
        </div>
        <div>
          <label className="font-bold block mb-1">Property</label>
          <input type="text" value={propertyAddr} onChange={(e) => setPropertyAddr(e.target.value)} className="form-control form-control-sm rounded-lg" />
        </div>
        <div>
          <label className="font-bold block mb-1">Tenant</label>
          <input type="text" value={tenantName} onChange={(e) => setTenantName(e.target.value)} className="form-control form-control-sm rounded-lg" />
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-xs">
        <div>
          <label className="font-bold block mb-1">Room</label>
          <input type="text" value={roomName} onChange={(e) => setRoomName(e.target.value)} className="form-control form-control-sm rounded-lg" />
        </div>
        {(['walls', 'flooring', 'doorsWindows', 'plumbing', 'electrical'] as const).map((field) => (
          <div key={field}>
            <label className="font-bold block mb-1 capitalize">{field}</label>
            <select
              value={roomStatus[field]}
              onChange={(e) => setRoomStatus((prev) => ({ ...prev, [field]: e.target.value }))}
              className="form-select form-select-sm rounded-lg"
            >
              <option>Good</option>
              <option>Fair / Minor Wear</option>
              <option>Needs Attention</option>
            </select>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
        <div>
          <label className="font-bold block mb-1">Notes &amp; Existing Condition</label>
          <input
            type="text"
            value={inspectionNotes}
            onChange={(e) => setInspectionNotes(e.target.value)}
            className="form-control form-control-sm rounded-lg"
          />
        </div>
        <div>
          <label className="font-bold block mb-1">Attach Photo</label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setPhotoName(e.target.files?.[0]?.name || '')}
            className="form-control form-control-sm rounded-lg"
          />
          {photoName && <div className="text-[11px] text-[#588157] mt-1">Attached: {photoName}</div>}
        </div>
      </div>

      <div className="rounded-2xl bg-[#F8F7F2] border border-[#DAD7CD] p-3.5 text-xs">
        <strong>{inspectionMode} Summary:</strong> {roomName} at <em>{propertyAddr}</em> (Tenant: {tenantName}) — Walls: {roomStatus.walls}, Flooring: {roomStatus.flooring}, Plumbing: {roomStatus.plumbing}.
      </div>
    </div>
  );
}
