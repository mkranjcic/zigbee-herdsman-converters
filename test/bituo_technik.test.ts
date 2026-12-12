import {describe, expect, it} from "vitest";
import {findByDevice} from "../src/index";
import {mockDevice} from "./utils";

describe("Bituo Technik / Zemismart SPM02-3Z3", () => {
    it("sets explicit Home Assistant names on multi-phase exposes", async () => {
        const device = mockDevice({
            modelID: "SPM02-3Z3",
            manufacturerName: "Zemismart",
            endpoints: [{ID: 1, inputClusters: ["genOnOff", "haElectricalMeasurement", "seMetering"]}],
        });
        const definition = await findByDevice(device);
        const exposes = typeof definition.exposes === "function" ? definition.exposes(device, {}) : definition.exposes;
        const byProp = Object.fromEntries(exposes.map((ex) => [ex.property, ex]));

        expect(byProp.energy_phase_a.homeassistant).toEqual({name: "Energy phase A"});
        expect(byProp.energy_phase_b.homeassistant).toEqual({name: "Energy phase B"});
        expect(byProp.energy_phase_c.homeassistant).toEqual({name: "Energy phase C"});
        expect(byProp.produced_energy_phase_a.homeassistant).toEqual({name: "Produced energy phase A"});
        expect(byProp.power_phase_b.homeassistant).toEqual({name: "Power phase B"});
        expect(byProp.power_phase_c.homeassistant).toEqual({name: "Power phase C"});
        expect(byProp.total_power.homeassistant).toEqual({name: "Total power"});
        expect(byProp.current_phase_b.homeassistant).toEqual({name: "Current phase B"});
        expect(byProp.voltage_phase_b.homeassistant).toMatchObject({name: "Voltage phase B", entityCategory: "diagnostic"});
        expect(byProp.voltage_phase_c.homeassistant).toMatchObject({name: "Voltage phase C", entityCategory: "diagnostic"});
    });
});
