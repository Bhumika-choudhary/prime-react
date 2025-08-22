import { useState, useEffect } from "react";
import { TreeSelect } from "primereact/treeselect";

export default function BasicDemo() {
  const [nodes, setNodes] = useState(null);
  const [selectedNodeKey, setSelectedNodeKey] = useState(null);
  const [selectedNodeKeys, setSelectedNodeKeys] = useState(null);
  const [selectedNodeKeys1, setSelectedNodeKeys1] = useState(null);

  // ✅ Local function for data
  const getTreeNodes = () => {
    return new Promise((resolve) => {
      resolve([
        {
          key: "0",
          label: "A - C",
          children: [
            { key: "0-0", label: "Amsterdam" },
            { key: "0-1", label: "Berlin" },
            { key: "0-2", label: "Chicago" },
          ],
        },
        {
          key: "1",
          label: "D - F",
          children: [
            { key: "1-0", label: "Delhi" },
            { key: "1-1", label: "Dubai" },
            { key: "1-2", label: "Frankfurt" },
          ],
        },
        {
          key: "2",
          label: "G - J",
          children: [
            { key: "2-0", label: "Geneva" },
            { key: "2-1", label: "Helsinki" },
            { key: "2-2", label: "Jakarta" },
          ],
        },
        {
          key: "3",
          label: "K - M",
          children: [
            { key: "3-0", label: "Kyoto" },
            { key: "3-1", label: "London" },
            { key: "3-2", label: "Madrid" },
          ],
        },
      ]);
    });
  };

  useEffect(() => {
    getTreeNodes().then((data) => setNodes(data));
  }, []);

  return (
    <div className="card flex flex-column gap-3 justify-content-center">
      <h3>Basic</h3>
      <TreeSelect
        value={selectedNodeKey}
        onChange={(e) => setSelectedNodeKey(e.value)}
        options={nodes}
        className="md:w-20rem w-full"
        placeholder="Select Item"
      />

      <h3>Multiple</h3>
      <TreeSelect
        value={selectedNodeKeys}
        onChange={(e) => setSelectedNodeKeys(e.value)}
        options={nodes}
        metaKeySelection={false}
        className="md:w-20rem w-full"
        selectionMode="multiple"
        placeholder="Select Items"
      />

      <h3>Checkbox</h3>
      <TreeSelect
        value={selectedNodeKeys1}
        onChange={(e) => setSelectedNodeKeys1(e.value)}
        options={nodes}
        metaKeySelection={false}
        className="md:w-20rem w-full"
        selectionMode="checkbox"
        display="chip"
        placeholder="Select Items"
      />
    </div>
  );
}
